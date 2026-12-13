// Turns what the vision model read from a tooltip into a piece the rating engine understands.

import { STATS, WEAPONS, SLOTS, TIERS, DEFAULT_TIER, ATTUNE_KEYS, norm } from "./data/stats.js";

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[a.length][b.length];
}

/** A line name as printed, without the [Turn] prefix, normalized: the key for names the player taught the site. */
export function lineText(name) {
  return norm(String(name ?? "").replace(/^\s*\[?\s*turn\s*\]?/i, ""));
}

/**
 * Stat key for a line name as printed on the tooltip, or null. `pool` limits the candidates.
 * `learned` maps lineText(name) -> stat key: names the player matched by hand earlier (checked first).
 */
export function resolveStat(name, pool = null, learned = {}) {
  const n = lineText(name);
  if (!n) return null;
  const keys = pool ?? Object.keys(STATS);
  if (learned[n] && keys.includes(learned[n])) return learned[n];
  let best = null;
  for (const k of keys) {
    for (const a of STATS[k].aliases) {
      if (a === n) return k;
      const dist = lev(a, n);
      const limit = Math.max(2, Math.floor(a.length * 0.15));
      if (dist <= limit && (!best || dist < best.dist)) best = { k, dist };
    }
  }
  return best?.k ?? null;
}

export function resolveWeapon(text) {
  const n = norm(text);
  if (!n) return null;
  for (const [k, w] of Object.entries(WEAPONS)) {
    if (w.aliases.some((a) => n.includes(norm(a)))) return k;
  }
  return null;
}

export function resolveSlot(text) {
  const n = norm(text);
  if (n.includes("weapon")) return "weapon";
  for (const [k, label] of Object.entries(SLOTS)) {
    if (n.includes(norm(label)) || n.includes(k)) return k;
  }
  if (n.includes("helm")) return "helmet";
  if (n.includes("chest")) return "chest";
  if (n.includes("bracer")) return "bracers";
  if (n.includes("greave") || n.includes("leg")) return "greaves";
  if (n.includes("ring")) return "disc";
  return resolveWeapon(text) ? "weapon" : null;
}

function num(v) {
  if (typeof v === "number") return v;
  const m = String(v ?? "").replace(",", ".").match(/-?\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
}

const MAIN_KEYS = Object.keys(STATS).filter((k) => !ATTUNE_KEYS.includes(k));

/**
 * reading: { item_name, slot, weapon_type, tier, rarity, relayed, lines: [{ name, value, turned }], attunement: { name, value } }
 * Returns { piece, problems[] }
 */
export function toPiece(reading, learned = {}) {
  const problems = [];
  const slot = resolveSlot(reading.slot) ?? resolveSlot(reading.weapon_type);
  if (!slot) problems.push("Couldn't tell which gear piece this is.");
  const weapon = slot === "weapon" ? resolveWeapon(reading.weapon_type ?? reading.slot) : null;
  if (slot === "weapon" && !weapon) problems.push("Couldn't tell the weapon type.");
  let tier = num(reading.tier);
  if (!TIERS.includes(tier)) {
    if (tier != null) problems.push(`Tier ${tier} has no max-roll data; using Tier ${DEFAULT_TIER}.`);
    tier = DEFAULT_TIER;
  }
  const lines = [];
  for (const l of reading.lines ?? []) {
    const turned = Boolean(l.turned) || /\[\s*turn\s*\]/i.test(l.name ?? "");
    const key = resolveStat(l.name, MAIN_KEYS, learned);
    const value = num(l.value);
    if (!key) {
      // keep it in its place with the value read: the player picks its stat on the card
      problems.push(`Line not recognized: "${l.name}", pick its stat on the card.`);
      lines.push({ key: "", value, turned, raw: String(l.name ?? ""), unknown: true });
      continue;
    }
    lines.push({ key, value, turned, raw: l.name });
  }
  if (lines.length > 5) problems.push("More than five stat lines were read; only the first five count.");
  let attune = null;
  if (reading.attunement?.name) {
    const key = resolveStat(reading.attunement.name, ATTUNE_KEYS);
    attune = { key, name: reading.attunement.name, value: num(reading.attunement.value) };
  }
  const rarity = ["gold", "purple", "blue"].includes(String(reading.rarity).toLowerCase())
    ? String(reading.rarity).toLowerCase() : "gold";
  return {
    piece: {
      name: reading.item_name || "", slot, weapon, tier, rarity,
      relayed: Boolean(reading.relayed), lines: lines.slice(0, 5), attune,
    },
    problems,
  };
}
