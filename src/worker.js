// Cloudflare Worker: serves the site (static assets) and reads gear tooltips with a Workers AI vision model.
// The screenshot is sent to the model and dropped: nothing is stored or logged.

const MAX_BYTES = 4 * 1024 * 1024;
const TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const DEFAULT_MODEL = "@cf/google/gemma-4-26b-a4b-it";

const PROMPT = `You read one gear tooltip from the game "Where Winds Meet" (global English client).
Copy the text exactly as printed. Do not guess values that are not visible.
- item_name: the item name at the top.
- slot: the type line, e.g. "Weapon - Mo Blade", "Disc", "Pendant", "Helmet", "Chestpiece", "Greaves", "Bracers".
- weapon_type: for a weapon, the part after "Weapon - " (e.g. "Mo Blade"); otherwise "".
- tier: the number after "Gear Tier" (e.g. 96), or null.
- rarity: "gold" or "purple" or "blue" from the colour of the name strip, or "unknown".
- relayed: true only if the tooltip says the item is relayed/relaid.
- lines: the bulleted stat lines under the fixed base stat, top to bottom, at most 5.
  Do NOT include the fixed base stat (e.g. "Physical Attack 65~151", or Max HP / Physical Defense shown as base stats).
  Do NOT include the attunement line (the one with a diamond bullet) or set bonuses.
  name: the stat name without the bullet or icons, keeping a "[Turn]" prefix if present (then turned = true).
  value: the number as printed, with "%" if printed.
- attunement: the LAST stat line, directly under the 5 lines and above the set bonus, marked with a diamond-shaped bullet instead of a round dot (e.g. "Physical Penetration 10.0"). Most gear has one; use null only if there is truly no such line.
If the image is not a Where Winds Meet gear tooltip, return lines as an empty array and slot "".`;

const SCHEMA = {
  type: "object",
  properties: {
    item_name: { type: "string" },
    slot: { type: "string" },
    weapon_type: { type: "string" },
    tier: { type: ["integer", "null"] },
    rarity: { type: "string", enum: ["gold", "purple", "blue", "unknown"] },
    relayed: { type: "boolean" },
    lines: {
      type: "array",
      maxItems: 6,
      items: {
        type: "object",
        properties: { name: { type: "string" }, value: { type: "string" }, turned: { type: "boolean" } },
        required: ["name", "value", "turned"],
      },
    },
    attunement: {
      type: ["object", "null"],
      properties: { name: { type: "string" }, value: { type: "string" } },
      required: ["name", "value"],
    },
  },
  required: ["item_name", "slot", "weapon_type", "tier", "rarity", "relayed", "lines", "attunement"],
};

// Returned by the local dev mode (no AI binding): a real Tier 96 Mo Blade tooltip, transcribed.
const SAMPLE_READING = {
  item_name: "Mirage Keening", slot: "Weapon - Mo Blade", weapon_type: "Mo Blade", tier: 96, rarity: "gold", relayed: false,
  lines: [
    { name: "Max Physical Attack", value: "55.0", turned: false },
    { name: "Art of Mo Blade DMG Boost", value: "6.0%", turned: false },
    { name: "[Turn]Max Physical Attack", value: "77.8", turned: true },
    { name: "Critical Rate", value: "8.8%", turned: false },
    { name: "Max Void Attack", value: "40.6", turned: false },
  ],
  attunement: { name: "Physical Penetration", value: "10.0" },
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function toBase64(buf) {
  const bytes = new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** The model's answer as an object: Workers AI returns either an object or OpenAI-style choices. */
export function extractReading(out) {
  let r = out?.response ?? out?.choices?.[0]?.message?.content ?? out;
  if (typeof r === "string") {
    const m = r.match(/\{[\s\S]*\}/);
    if (!m) throw new Error("no JSON in model output");
    r = JSON.parse(m[0]);
  }
  if (!r || typeof r !== "object" || !Array.isArray(r.lines)) throw new Error("unexpected model output");
  return r;
}

async function readTooltip(request, env) {
  if (env.READ_LIMIT) {
    const ip = request.headers.get("cf-connecting-ip") ?? "anon";
    const { success } = await env.READ_LIMIT.limit({ key: ip });
    if (!success) return json({ error: "rate_limited" }, 429);
  }
  const type = (request.headers.get("content-type") ?? "").split(";")[0].trim();
  if (!TYPES.has(type)) return json({ error: "bad_type" }, 415);
  const len = Number(request.headers.get("content-length") ?? 0);
  if (len > MAX_BYTES) return json({ error: "too_big" }, 413);
  const buf = await request.arrayBuffer();
  if (buf.byteLength === 0) return json({ error: "empty" }, 400);
  if (buf.byteLength > MAX_BYTES) return json({ error: "too_big" }, 413);

  if (!env.AI) {
    if (env.FAKE_AI === "1") return json({ reading: SAMPLE_READING });
    return json({ error: "model_failed" }, 502);
  }
  const dataUrl = `data:${type};base64,${toBase64(buf)}`;
  let out;
  try {
    out = await env.AI.run(env.MODEL || DEFAULT_MODEL, {
      messages: [{
        role: "user",
        content: [
          { type: "text", text: PROMPT },
          { type: "image_url", image_url: { url: dataUrl, detail: "high" } },
        ],
      }],
      response_format: { type: "json_schema", json_schema: { name: "gear_tooltip", schema: SCHEMA, strict: true } },
      chat_template_kwargs: { enable_thinking: false },
      temperature: 0,
      max_tokens: 800,
    });
  } catch (err) {
    console.error("model error", err?.message);
    return json({ error: "model_failed" }, 502);
  }
  try {
    return json({ reading: extractReading(out) });
  } catch (err) {
    console.error("parse error", err?.message);
    return json({ error: "unreadable" }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/read") {
      if (request.method !== "POST") return json({ error: "method" }, 405);
      return readTooltip(request, env);
    }
    if (url.pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },
};
