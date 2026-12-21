import { BUILDS } from "./data/builds.js";
import { STATS, WEAPONS, TIERS, DEFAULT_TIER, ATTUNE_KEYS, capOf, typicalRoll, pathLabel, RELAY_SHARE, PANEL_CAPS } from "./data/stats.js";
import { gradeSet, statLabel, VERDICTS } from "./score.js";
import { toPiece, lineText } from "./parse.js";

const SLOT_ORDER = ["w1", "w2", "disc", "pendant", "helmet", "chest", "greaves", "bracers"];
const SLOT_OF = { w1: "weapon", w2: "weapon", disc: "disc", pendant: "pendant", helmet: "helmet", chest: "chest", greaves: "greaves", bracers: "bracers" };
const SLOT_LABEL = { disc: "Disc", pendant: "Pendant", helmet: "Helmet", chest: "Chestpiece", greaves: "Greaves", bracers: "Bracers" };
const STORE = "wwm-gear-v1";
// line names the player matched to a stat by hand (lineText -> stat key), used on the next screenshots
const NAMES_STORE = "wwm-gear-names";
const learnedNames = (() => { try { return JSON.parse(localStorage.getItem(NAMES_STORE)) ?? {}; } catch { return {}; } })();
function learnName(raw, key) {
  const t = lineText(raw);
  if (!t || !key) return;
  learnedNames[t] = key;
  try { localStorage.setItem(NAMES_STORE, JSON.stringify(learnedNames)); } catch { /* storage full or off */ }
  // the same unrecognized name elsewhere in the set takes the stat too
  for (const p of Object.values(state.slots)) {
    for (const l of p?.lines ?? []) if (l.unknown && lineText(l.raw) === t) { l.key = key; l.unknown = false; }
  }
}
const MARK = { good: "✓", ok: "~", low: "↓", wrong: "✗", wasted: "✗", unknown: "?" };
const MARK_TITLE = {
  good: "Right stat, good roll", ok: "Acceptable fallback stat", low: "Right stat, low roll",
  wrong: "Wrong line", wasted: "No PvE damage", unknown: "Value unknown",
};
const MAIN_KEYS = Object.keys(STATS).filter((k) => !ATTUNE_KEYS.includes(k));

// Tiers above 100 are not in the global client yet; a piece read at a higher tier still keeps it.
const MAX_SHOWN_TIER = 100;
const SHOWN_TIERS = TIERS.filter((t) => t <= MAX_SHOWN_TIER);
const $ = (s, el = document) => el.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, "");
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null) e.append(kid.nodeType ? kid : document.createTextNode(kid));
  return e;
};

// ---------- state ----------
let state = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE));
    if (s && BUILDS.some((b) => b.id === s.buildId)) return s;
  } catch { /* fresh start */ }
  return { buildId: "bamboocut-kite-max", tier: DEFAULT_TIER, slots: {} };
}
function save() {
  localStorage.setItem(STORE, JSON.stringify(state));
}
const build = () => BUILDS.find((b) => b.id === state.buildId);
const buildWeapons = () => build().pieces.filter((p) => !SLOT_OF[p.slot] && WEAPONS[p.slot]).map((p) => p.slot);

function blankPiece(slotKey) {
  const slot = SLOT_OF[slotKey];
  const weapon = slot === "weapon" ? buildWeapons()[slotKey === "w1" ? 0 : 1] ?? "sword" : null;
  return {
    name: "", slot, weapon, tier: state.tier, rarity: "gold", relayed: false,
    lines: Array.from({ length: 5 }, () => ({ key: "", value: null, turned: false })),
    attune: null, manual: true,
  };
}

// ---------- setup ----------
function initSetup() {
  const sel = $("#build");
  const byPath = {};
  for (const b of BUILDS) (byPath[b.path] ??= []).push(b);
  for (const [path, list] of Object.entries(byPath)) {
    const g = el("optgroup", { label: pathLabel(path) });
    for (const b of list) g.append(el("option", { value: b.id, text: `${b.name} · ${b.variant} (${b.role})` }));
    sel.append(g);
  }
  sel.value = state.buildId;
  sel.addEventListener("change", () => { state.buildId = sel.value; save(); render(); });
  buildPicker(sel, byPath);

  const tier = $("#tier");
  if (state.tier > MAX_SHOWN_TIER) state.tier = DEFAULT_TIER;
  for (const t of SHOWN_TIERS) tier.append(el("option", { value: t, text: `Tier ${t}` }));
  tier.value = state.tier;
  tier.addEventListener("change", () => {
    state.tier = Number(tier.value);
    for (const p of Object.values(state.slots)) if (p?.manual) p.tier = state.tier;
    save(); render();
  });

  $("#clearAll").addEventListener("click", () => {
    if (!Object.values(state.slots).some(Boolean)) return;
    if (!confirm("Remove all gear from this page?")) return;
    state.slots = {}; save(); render();
  });
  $("#exportSet").addEventListener("click", exportSet);
  const setFile = $("#setFile");
  $("#importSet").addEventListener("click", () => setFile.click());
  setFile.addEventListener("change", () => { if (setFile.files[0]) importSet(setFile.files[0]); setFile.value = ""; });
}

// ---------- build picker: a listbox over the hidden <select>, with each path's icon at the row's end ----------
const pathIcon = (b) => `/img/paths/${b.id.split("-")[1]}.png`;
const buildText = (b) => `${b.name} · ${b.variant} (${b.role})`;
/** The game's path badge: a rounded bar in the path's colour, "Path - Sub" and the path icon at the end. */
const pathPill = (b) => el("span", { class: `path-pill p-${b.path}` },
  el("span", { class: "pill-name" }, b.name.replace(" ", " - "),
    el("img", { src: pathIcon(b), alt: "", width: 34, height: 34 })),
  el("span", { class: "pill-variant", text: b.variant.replace(/^(Max|Min)\b/, "$1 build") }));

function buildPicker(sel, byPath) {
  sel.hidden = true;
  const btn = el("button", { type: "button", class: "picker-btn", "aria-haspopup": "listbox", "aria-expanded": "false" });
  const list = el("ul", { class: "picker-list", role: "listbox", tabindex: "-1", hidden: true });
  const opts = [];
  for (const [path, builds] of Object.entries(byPath)) {
    list.append(el("li", { class: "picker-group", role: "presentation", text: pathLabel(path) }));
    for (const b of builds) {
      const li = el("li", { class: "picker-opt", role: "option", "data-id": b.id },
        pathPill(b));
      li.addEventListener("click", () => choose(b.id));
      li.addEventListener("mousemove", () => focus(opts.indexOf(li)));
      opts.push(li); list.append(li);
    }
  }
  sel.after(btn, list);
  $('label[for="build"]')?.addEventListener("click", (e) => { e.preventDefault(); btn.focus(); });
  let active = -1;
  const focus = (i) => { opts[active]?.classList.remove("active"); active = Math.max(0, Math.min(i, opts.length - 1)); opts[active].classList.add("active"); };
  const show = () => {
    const b = BUILDS.find((x) => x.id === sel.value);
    btn.setAttribute("aria-label", `Your build: ${buildText(b)}`);
    btn.replaceChildren(pathPill(b));
    opts.forEach((o) => o.setAttribute("aria-selected", String(o.dataset.id === sel.value)));
  };
  const open = (on) => {
    list.hidden = !on; btn.setAttribute("aria-expanded", String(on));
    if (on) { focus(opts.findIndex((o) => o.dataset.id === sel.value)); opts[active].scrollIntoView({ block: "nearest" }); }
  };
  const choose = (id) => { open(false); btn.focus(); if (id !== sel.value) { sel.value = id; sel.dispatchEvent(new Event("change")); } show(); };
  btn.addEventListener("click", () => open(list.hidden));
  btn.addEventListener("keydown", (e) => {
    const isOpen = !list.hidden;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!isOpen) return open(true);
      focus(active + (e.key === "ArrowDown" ? 1 : -1)); opts[active].scrollIntoView({ block: "nearest" });
    } else if ((e.key === "Enter" || e.key === " ") && isOpen) { e.preventDefault(); choose(opts[active].dataset.id); }
    else if (e.key === "Escape" && isOpen) { e.preventDefault(); open(false); }
  });
  document.addEventListener("click", (e) => { if (!list.hidden && !btn.contains(e.target) && !list.contains(e.target)) open(false); });
  sel.addEventListener("change", show); // imports set sel.value then call render; keep the button in step
  show();
}

// ---------- export / import a gear set (a JSON file; the page itself keeps it in localStorage) ----------
const EXPORT_APP = "wwm-gear";

function exportSet() {
  const data = { app: EXPORT_APP, version: 1, exported: new Date().toISOString(),
    buildId: state.buildId, tier: state.tier, slots: state.slots };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = el("a", { href: URL.createObjectURL(blob), download: `wwm-gear-${state.buildId}-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Keeps only what the page understands; throws on anything that is not a gear set file. */
function cleanSet(data) {
  if (!data || typeof data !== "object" || (data.app && data.app !== EXPORT_APP)) throw new Error("Not a WWM Gear Check file.");
  if (!BUILDS.some((b) => b.id === data.buildId)) throw new Error("Unknown build in the file.");
  if (!data.slots || typeof data.slots !== "object") throw new Error("The file has no gear.");
  const num = (v) => (v === "" || v == null || !Number.isFinite(Number(v)) ? "" : Number(v));
  const str = (v, max = 80) => (typeof v === "string" ? v.slice(0, max) : "");
  const slots = {};
  for (const key of SLOT_ORDER) {
    const p = data.slots[key];
    if (!p || typeof p !== "object" || !Array.isArray(p.lines)) continue;
    slots[key] = {
      name: str(p.name), slot: SLOT_OF[key] ?? key,
      weapon: WEAPONS[p.weapon] ? p.weapon : null,
      tier: TIERS.includes(Number(p.tier)) ? Number(p.tier) : DEFAULT_TIER,
      rarity: p.rarity === "purple" ? "purple" : "gold",
      relayed: p.relayed === true, manual: p.manual === true,
      lines: p.lines.slice(0, 5).map((l) => ({
        key: STATS[l?.key] ? l.key : null, value: num(l?.value), turned: l?.turned === true,
        ...(l?.unknown === true && !STATS[l?.key] ? { unknown: true, raw: str(l.raw) } : {}),
      })),
      attune: p.attune && typeof p.attune === "object"
        ? { key: ATTUNE_KEYS.includes(p.attune.key) ? p.attune.key : null, name: str(p.attune.name, 120), value: num(p.attune.value) } : null,
    };
  }
  return { buildId: data.buildId, tier: TIERS.includes(Number(data.tier)) ? Number(data.tier) : DEFAULT_TIER, slots };
}

async function importSet(file) {
  try {
    if (file.size > 200_000) throw new Error("File too big for a gear set.");
    const next = cleanSet(JSON.parse(await file.text()));
    if (Object.values(state.slots).some(Boolean) && !confirm("Replace the gear on this page with the imported set?")) return;
    state = next;
    $("#build").value = state.buildId;
    $("#build").dispatchEvent(new Event("change"));
    $("#tier").value = String(Math.min(state.tier, MAX_SHOWN_TIER));
    save(); render();
  } catch (err) {
    alert(`Couldn't import ${file.name}: ${err instanceof SyntaxError ? "not a valid JSON file." : err.message}`);
  }
}

/** "A, B, C, 4th Inner Way, D, or, E, *" -> "A, B, C + 4th: D or E" */
function innerWays(text) {
  return text
    .replace(/, \*/g, "")
    .replace(/, (?:4th Inner Way|3rd \+ 4th Inner Ways|Recommended), /g, " + ")
    .replace(/, or, /g, " or ")
    .replace(/, \+, /g, " + ");
}

/** Panel caps of the rate stats this build stacks, e.g. "Affinity Rate 40% (above it is wasted)". */
function capsText(b) {
  const keys = Object.keys(PANEL_CAPS).filter((k) => b.budget[k]);
  return keys.length
    ? `${keys.map((k) => `${STATS[k].label} ${PANEL_CAPS[k]}%`).join(", ")} on the character panel, all sources added up; anything above is wasted.`
    : "";
}

function renderBuildInfo() {
  const b = build();
  const box = $("#buildInfo");
  box.replaceChildren(
    el("summary", { text: `What ${b.name} (${b.variant}) wants` }),
    el("dl", {},
      ...[
        ["Weapons", b.weapons], ["Set", b.set], ["Bow", b.bow], ["Inner Ways", innerWays(b.innerWays)],
        ["Line plan (40)", `${b.stats} + god rolls: ${b.godRolls}`],
        ["6th line", `Weapons, Disc, Pendant: Physical Penetration. Armor: ${b.attune.join(" or ") || "no recommendation"}`],
        b.priority && ["Attribute priority", b.priority],
        b.avoidText && ["Avoid", b.avoidText],
        b.armorRule && ["Armor rule", b.armorRule],
        capsText(b) && ["Panel caps", capsText(b)],
      ].filter(Boolean).flatMap(([k, v]) => [el("dt", { text: k }), el("dd", { text: v })]),
    ),
  );
}

// ---------- screenshots ----------
function initDrop() {
  const drop = $("#drop");
  const file = $("#file");
  $("#pick").addEventListener("click", (e) => { e.stopPropagation(); file.click(); });
  drop.addEventListener("click", () => file.click());
  drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); file.click(); } });
  file.addEventListener("change", () => { addFiles([...file.files]); file.value = ""; });
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", (e) => {
    e.preventDefault(); drop.classList.remove("over");
    addFiles([...e.dataTransfer.files]);
  });
  $("#trayWrap").addEventListener("click", (e) => e.stopPropagation());
  $("#importBtn").addEventListener("click", () => importItems(tray.filter((t) => t.status === "pending")));
  $("#clearTray").addEventListener("click", () => { for (const t of [...tray]) if (t.status !== "reading") removeFromTray(t); });
  window.addEventListener("paste", (e) => {
    const files = [...(e.clipboardData?.files ?? [])].filter((f) => f.type.startsWith("image/"));
    if (files.length) { e.preventDefault(); addFiles(files); }
  });
}

const ERRORS = {
  bad_type: "Not a PNG, JPEG or WebP image.", too_big: "Image too big (max 4 MB). Crop it to the tooltip.",
  rate_limited: "Too many screenshots for now. Wait a minute.", model_failed: "The reader is busy. Try again.",
  unreadable: "Couldn't read a gear tooltip in that image.", empty: "Empty file.",
};

// Screenshots wait in the tray until Import is pressed; nothing is sent before that.
const TRAY_MAX = 20; // the Worker allows 20 reads a minute per visitor
const tray = []; // { id, file, url, status: "pending" | "reading" | "done" | "error", msg }
let trayId = 0;

function addFiles(files) {
  const images = files.filter((f) => /^image\/(png|jpeg|webp)$/.test(f.type));
  const room = TRAY_MAX - tray.length;
  for (const file of images.slice(0, Math.max(room, 0))) {
    tray.push({ id: ++trayId, file, url: URL.createObjectURL(file), status: "pending", msg: "" });
  }
  $("#trayNote").textContent = images.length > room
    ? `The tray holds ${TRAY_MAX} screenshots; ${images.length - Math.max(room, 0)} not added.` : "";
  renderTray();
}

function removeFromTray(item) {
  URL.revokeObjectURL(item.url);
  tray.splice(tray.indexOf(item), 1);
  renderTray();
}

function renderTray() {
  const list = $("#tray");
  list.replaceChildren(...tray.map((item) => {
    const name = item.file.name || "pasted image";
    const badge = { reading: "…", done: "✓", error: "!" }[item.status];
    return el("li", { class: `tile ${item.status}`, title: item.msg ? `${name}: ${item.msg}` : name }, [
      el("div", { class: "thumb" }, [
        el("img", { src: item.url, alt: name }),
        ...(badge ? [el("span", { class: "badge", text: badge })] : []),
        el("button", { type: "button", class: "tile-x", "aria-label": `Remove ${name}`, text: "×",
          disabled: item.status === "reading", onclick: () => removeFromTray(item) }),
      ]),
      el("div", { class: "tile-name", text: item.status === "pending" || item.status === "reading" ? name : item.msg }),
      ...(item.status === "error"
        ? [el("button", { type: "button", class: "tile-retry", text: "Retry", onclick: () => importItems([item]) })] : []),
    ]);
  }));
  const pending = tray.filter((t) => t.status === "pending").length;
  const busy = tray.some((t) => t.status === "reading");
  $("#trayBar").hidden = tray.length === 0;
  const imp = $("#importBtn");
  imp.textContent = busy ? "Reading…" : `Import ${pending} screenshot${pending === 1 ? "" : "s"}`;
  imp.disabled = busy || pending === 0;
}

async function readOne(item) {
  item.status = "reading"; item.msg = ""; renderTray();
  try {
    const res = await fetch("/api/read", { method: "POST", headers: { "content-type": item.file.type }, body: item.file });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(ERRORS[body.error] ?? `Error ${res.status}`);
    const { piece, problems } = toPiece(body.reading, learnedNames);
    if (!piece.slot) throw new Error(problems[0] ?? "Not a gear tooltip.");
    const where = place(piece);
    item.status = "done";
    item.msg = `${piece.name || "Piece"} → ${where}${problems.length ? ` (check: ${problems.join(" ")})` : ""}`;
    save(); render();
  } catch (err) {
    item.status = "error"; item.msg = err.message;
  }
  renderTray();
}

// 4 readers in parallel, each taking the next screenshot as soon as it is free
async function importItems(items) {
  let next = 0;
  const reader = async () => { while (next < items.length) await readOne(items[next++]); };
  await Promise.all(Array.from({ length: Math.min(4, items.length) }, reader));
}

/** Put a read piece in its slot; returns the slot's label. */
function place(piece) {
  if (piece.slot === "weapon") {
    const ws = buildWeapons();
    let key = ws[0] === piece.weapon && !state.slots.w1 ? "w1"
      : ws[1] === piece.weapon && !state.slots.w2 ? "w2"
      : !state.slots.w1 ? "w1" : !state.slots.w2 ? "w2"
      : ws[1] === piece.weapon ? "w2" : "w1";
    state.slots[key] = piece;
    return WEAPONS[piece.weapon]?.label ?? "Weapon";
  }
  state.slots[piece.slot] = piece;
  return SLOT_LABEL[piece.slot];
}

// ---------- slot cards ----------
function statOptions(selected) {
  const s = el("select", { "aria-label": "Stat" }, el("option", { value: "", text: "— not out yet —" }));
  for (const k of MAIN_KEYS) s.append(el("option", { value: k, text: STATS[k].label, selected: k === selected }));
  return s;
}

function renderSlots(result) {
  const host = $("#slots");
  host.replaceChildren();
  const ws = buildWeapons();
  const gradedBySlot = new Map(result ? result.entries : []);
  for (const key of SLOT_ORDER) {
    const piece = state.slots[key];
    const node = $("#slotTpl").content.firstElementChild.cloneNode(true);
    const label = SLOT_OF[key] === "weapon"
      ? `Weapon · ${WEAPONS[piece?.weapon ?? ws[key === "w1" ? 0 : 1]]?.label ?? "?"}`
      : SLOT_LABEL[key];
    $(".slot-name", node).textContent = label;
    const body = $(".slot-body", node);
    if (!piece) {
      node.classList.add("empty");
      body.append(
        el("p", { class: "slot-empty", text: "No piece yet: add a screenshot, or" }),
        el("div", { class: "slot-foot" }, el("button", {
          type: "button", text: "Type its lines", onclick: () => { state.slots[key] = blankPiece(key); save(); render(); },
        })),
      );
      host.append(node);
      continue;
    }
    const g = gradedBySlot.get(key);
    $(".item-name", node).textContent = [piece.name, `Tier ${piece.tier}`, piece.relayed ? "relayed" : ""].filter(Boolean).join(" · ");
    if (g && g.fits) {
      const pct = Math.round(g.score * 1000) / 10;
      const sc = $(".slot-score", node);
      sc.textContent = `${pct}%`;
      sc.className = `slot-score ${pct >= 90 ? "v-good" : pct >= 75 ? "v-low" : "v-wrong"}`;
    } else if (g) {
      node.classList.add("nofit");
      $(".slot-score", node).textContent = "—";
    }
    if (piece.relayed) {
      node.classList.add("relayed");
      $(".slot-score", node).append(el("span", { class: "relay-up", title: "Relayed", "aria-label": "Relayed", text: "↑" }));
    }

    if (piece.slot === "weapon") {
      const wsel = el("select", { "aria-label": "Weapon type" });
      for (const [k, w] of Object.entries(WEAPONS)) wsel.append(el("option", { value: k, text: w.label, selected: k === piece.weapon }));
      wsel.addEventListener("change", () => { piece.weapon = wsel.value; save(); render(); });
      body.append(wsel);
    }
    if (g && !g.fits) body.append(el("p", { class: "note bad", text: g.reason }));

    // always 5 line slots, so a line the reader missed can be filled in here
    while (piece.lines.length < 5) piece.lines.push({ key: "", value: null, turned: false });
    piece.lines.forEach((line, i) => {
      const gl = g?.lines?.find((x) => x.origIndex === i);
      const sel = statOptions(line.key);
      sel.addEventListener("change", () => {
        line.key = sel.value;
        if (line.unknown && line.key) {
          // a line the reader couldn't name: keep the value it read, remember the name for next time
          learnName(line.raw, line.key);
          line.unknown = false;
          if (line.value == null) line.value = typicalRoll(line.key, piece.tier);
        } else {
          // a new stat starts at its typical roll (middle of its range); edit the value to the real one
          line.value = line.key ? typicalRoll(line.key, piece.tier) : null;
        }
        save(); render();
      });
      const typical = line.key ? typicalRoll(line.key, piece.tier) : null;
      const val = el("input", {
        type: "number", step: "0.1", min: "0", value: line.value ?? "", "aria-label": "Value",
        placeholder: typical ?? "", title: typical ? `Typical roll: ${typical}` : "",
      });
      val.addEventListener("change", () => { line.value = val.value === "" ? null : Number(val.value); save(); render(); });
      const cap = line.key ? capOf(line.key, piece.tier) : null;
      const title = [line.turned ? "[Turn] retuned line" : "", i === 0 ? "Line 1 (initial, can't be retuned)" : "",
        cap ? `Tier ${piece.tier}: typical ${typical}, max ${cap}${STATS[line.key]?.pct ? "%" : ""}` : "",
        PANEL_CAPS[line.key] ? `Panel cap ${PANEL_CAPS[line.key]}% (all sources)` : "",
        gl && line.key ? `${MARK_TITLE[gl.verdict]}${gl.share != null ? ` (${Math.round(gl.share * 100)}% of max)` : ""}${gl.reason ? `: ${gl.reason}` : ""}` : ""]
        .filter(Boolean).join(" · ");
      const mark = el("span", {
        class: `mark-v v-${gl?.verdict ?? "unknown"}`, title, text: line.key ? MARK[gl?.verdict ?? "unknown"] : "",
      });
      const row = el("div", { class: `row${line.unknown ? " unknown-line" : ""}`, title }, sel, val, mark);
      body.append(row);
      if (line.unknown) {
        body.append(el("p", { class: "note unread", text: `Not recognized: "${line.raw}". Pick its stat above; it will be recognized next time.` }));
      }
    });

    // flags
    const relayed = el("input", { type: "checkbox", checked: piece.relayed });
    relayed.addEventListener("change", () => { piece.relayed = relayed.checked; save(); render(); });
    const turnSel = el("select", { "aria-label": "Retuned line" }, el("option", { value: "-1", text: "none" }));
    piece.lines.forEach((l, i) => { if (i > 0) turnSel.append(el("option", { value: i, text: `line ${i + 1}`, selected: l.turned })); });
    turnSel.addEventListener("change", () => {
      piece.lines.forEach((l, i) => { l.turned = i === Number(turnSel.value); });
      save(); render();
    });
    body.prepend(el("label", { class: "relay-toggle" }, relayed, "Relayed (lines capped at 94%, can't be retuned)"));
    body.append(el("div", { class: "flags" },
      el("label", { title: "The one line you retuned (shown as [Turn] in game)" }, "Turn:", turnSel)));

    // attunement
    body.append(attuneRow(piece, g));

    if (g?.fits) {
      if (g.wanted.length && g.verdict !== "keep") {
        body.append(el("p", { class: "wanted", text: `Set still needs (this slot can roll): ${g.wanted.join(", ")}` }));
      }
      if (g.notes.length && g.verdict !== "keep") {
        body.append(el("ul", { class: "slot-actions" }, g.notes.map((t) => el("li", { text: t }))));
      }
    }
    body.append(el("div", { class: "slot-foot" }, el("button", {
      type: "button", class: "ghost", text: "Remove", onclick: () => { delete state.slots[key]; save(); render(); },
    })));
    host.append(node);
  }
}

function attuneRow(piece, g) {
  const b = build();
  const armor = !["weapon", "disc", "pendant"].includes(piece.slot);
  const options = armor ? [...new Set([...(b.attune ?? []), ...(piece.attune?.name && !piece.attune.key ? [piece.attune.name] : [])])] : [];
  const sel = el("select", { "aria-label": "6th line" }, el("option", { value: "", text: "6th line: none" }));
  if (!armor) for (const k of ATTUNE_KEYS) sel.append(el("option", { value: `k:${k}`, text: STATS[k].label, selected: piece.attune?.key === k }));
  for (const n of options) sel.append(el("option", { value: `n:${n}`, text: n, selected: piece.attune?.name === n && !piece.attune?.key }));
  if (armor) sel.append(el("option", { value: "n:other", text: "Another skill boost", selected: piece.attune?.name === "other" }));
  sel.addEventListener("change", () => {
    const v = sel.value;
    if (!v) piece.attune = null;
    else if (v.startsWith("k:")) piece.attune = { key: v.slice(2), name: STATS[v.slice(2)].label, value: piece.attune?.value ?? null };
    else piece.attune = { key: null, name: v.slice(2), value: piece.attune?.value ?? null };
    save(); render();
  });
  const val = el("input", { type: "number", step: "0.1", min: "0", value: piece.attune?.value ?? "", "aria-label": "6th line value" });
  val.addEventListener("change", () => { if (piece.attune) { piece.attune.value = val.value === "" ? null : Number(val.value); save(); render(); } });
  const v = g?.attune?.verdict;
  const mark = el("span", {
    class: `mark-v ${v === "good" ? "v-good" : v === "ok" ? "v-low" : v ? "v-wrong" : "v-unknown"}`,
    title: g?.attune?.text ?? "", text: v === "good" ? "✓" : v === "ok" ? "~" : v === "wrong" || v === "missing" ? "✗" : "",
  });
  const wrap = el("div", { class: "att" }, el("div", { class: "row" }, sel, val, mark));
  if (g?.attune?.text && v !== "good") wrap.append(el("p", { class: "note", text: g.attune.text }));
  return wrap;
}

// ---------- results ----------
function ringSvg(share) {
  const r = 52, c = 2 * Math.PI * r;
  const mk = (frac) => {
    const a = frac * 2 * Math.PI;
    return [60 + Math.cos(a) * 44, 60 + Math.sin(a) * 44, 60 + Math.cos(a) * 60, 60 + Math.sin(a) * 60];
  };
  const [x1, y1, x2, y2] = mk(RELAY_SHARE);
  const color = share >= RELAY_SHARE - 0.005 ? "var(--accent)" : share >= 0.8 ? "var(--good)" : share >= 0.6 ? "var(--low)" : "var(--bad)";
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--panel-2)" stroke-width="12"/>
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round"
      stroke-dasharray="${(share * c).toFixed(1)} ${c.toFixed(1)}"/>
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--accent)" stroke-width="3"/>
  </svg>`;
}

function slotName(piece) {
  return piece.slot === "weapon" ? WEAPONS[piece.weapon]?.label ?? "Weapon" : SLOT_LABEL[piece.slot];
}

function renderResult(result) {
  const n = result.pieces.length;
  $("#result").hidden = !n;

  if (n) {
    const pct = Math.round(result.overall * 1000) / 10;
    $("#ring").innerHTML = `${ringSvg(result.overall)}<div class="num"><b>${pct}%</b><span>graduation</span></div>`;
    const fit = result.pieces.filter((p) => p.fits).length;
    $("#scoreText").replaceChildren(
      el("h3", { text: result.complete ? "Your full set" : `${n} of 8 pieces graded` }),
      el("p", { text: result.complete
        ? `Gold mark = a perfect relayed set (${RELAY_SHARE * 100}%). Above it means max-roll gear.`
        : `Missing pieces count as 0. The ${n} piece${n > 1 ? "s" : ""} you added average ${Math.round(result.partial * 1000) / 10}%.` }),
      ...(fit < n ? [el("p", { text: `${n - fit} piece(s) don't belong to ${build().name}.` })] : []),
    );
  }

  // what to do with each piece: only for a full set
  const ups = $("#upgrades");
  ups.replaceChildren();
  $("#upgradesNote").hidden = result.complete;
  $("#upgradesLegend").hidden = !result.complete;
  if (result.complete) {
    for (const v of result.verdicts) {
      ups.append(el("li", {},
        el("span", { class: `vtag ${v.tag}`, text: VERDICTS[v.tag] }),
        el("span", { class: "where" }, slotName(v.piece), el("small", { text: `${Math.round(v.score * 100)}%` })),
        el("span", { class: "gain", text: v.gain >= 0.0005 ? `up to +${(v.gain * 100).toFixed(1)}%` : "" }),
        el("span", { class: "why", text: v.notes.join(" ") })));
    }
  }

  // budget
  $("#budgetNote").textContent = "Lines of each stat across your gear, against the build's 40-line plan for all 8 pieces.";
  const tb = $("#budget tbody");
  tb.replaceChildren();
  const order = { missing: 0, over: 1, ok: 2 };
  for (const r of [...result.budget].sort((a, b) => order[a.status] - order[b.status] || Math.abs(b.diff) - Math.abs(a.diff))) {
    const status = r.status === "missing" ? `missing ${Math.round(-r.diff)}` : r.status === "over" ? `over by ${Math.round(r.diff)}` : "on target";
    tb.append(el("tr", {},
      el("td", {}, r.label, r.cap ? el("small", { class: "cap-note",
        title: "Cap on your character panel: every source added up (gear, inner ways, sets, base). Anything above it is wasted.",
        text: `gear ${r.gearPct}% · panel cap ${r.cap}%` }) : null),
      el("td", { text: `${r.want}` }),
      el("td", { text: `${Math.round(r.got)}` }),
      el("td", {}, el("span", { class: `pill ${r.status}`, text: status }))));
  }
  const w = $("#wasted");
  w.replaceChildren();
  if (result.wasted.length) {
    const groups = {};
    for (const x of result.wasted) {
      const k = `${x.label}|${x.reason}`;
      (groups[k] ??= { ...x, where: [] }).where.push(slotName(x.slot));
    }
    w.append(el("h3", { text: "Wasted lines" }), el("ul", {}, Object.values(groups).map((x) =>
      el("li", { text: `${x.label} ×${x.where.length} (${x.where.join(", ")}): ${x.reason}` }))));
  }
}

function render() {
  renderBuildInfo();
  const keys = SLOT_ORDER.filter((k) => state.slots[k]);
  const pieces = keys.map((k) => ({
    ...state.slots[k],
    lines: state.slots[k].lines.map((l, i) => ({ ...l, origIndex: i })).filter((l) => l.key),
  }));
  const result = gradeSet(pieces, build());
  result.entries = keys.map((k, i) => [k, result.pieces[i]]);
  renderSlots(result);
  renderResult(result);
}

initSetup();
initDrop();
render();
