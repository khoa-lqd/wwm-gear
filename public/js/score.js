// Gear rating engine. Pure functions, no DOM: used by the page and by the tests.
//
// A piece is { slot, weapon, tier, rarity, relayed, lines: [{ key, value, turned }], attune: { key, name, value } | null }
//   slot: weapon | disc | pendant | helmet | chest | greaves | bracers; weapon: a WEAPONS key when slot = weapon.
// A build comes from data/builds.js.

import { STATS, capOf, typicalRoll, RELAY_SHARE, WEAPONS, norm, PANEL_CAPS, PATHS } from "./data/stats.js";

export const ALT_WEIGHT = 0.85; // a fallback line ("or …" in the guide) is worth 85% of a preferred one
// lines with no PvE damage: defensive stats, and the PvP line (Boost Vs. Player Units)
const DEFENSIVE = new Set(["body", "defense", "maxHp", "physDef", "vsPlayer"]);

/** Share of the tier's maximum this line rolled (0..1), or null when the max is unknown. */
export function rollShare(line, tier) {
  const cap = capOf(line.key, tier);
  if (!cap || line.value == null || Number.isNaN(line.value)) return null;
  return Math.max(0, Math.min(1, line.value / cap));
}

function isPathAttack(key) {
  return /^(max|min)_/.test(key);
}

/** Does stat `key` satisfy a template token for this piece and build? */
export function tokenMatches(token, key, piece, build) {
  if (token === key) return true;
  if (token === "art") return piece.slot === "weapon" && key === `art_${piece.weapon}`;
  if (token === "minOtherPath") return key.startsWith("min_") && key !== `min_${build.path}`;
  return false;
}

function cellWeight(cell, key, piece, build) {
  const [opts, alts] = cell;
  if (opts.some((t) => tokenMatches(t, key, piece, build))) return 1;
  if (alts.some((t) => tokenMatches(t, key, piece, build))) return ALT_WEIGHT;
  return 0;
}

/** The template(s) of `build` that fit `piece`: by weapon type for weapons, by slot otherwise. */
export function templatesFor(piece, build) {
  const want = piece.slot === "weapon" ? piece.weapon : piece.slot;
  return build.pieces.filter((p) => p.slot === want);
}

/** Best assignment of the piece's lines to the template's five cells (max total value). */
function bestAssignment(lines, cells, piece, build) {
  const weights = lines.map((l) => cells.map((c) => cellWeight(c, l.key, piece, build)));
  // the small weight term keeps a fitting line assigned even when its roll is unknown
  const values = weights.map((row, i) => row.map((w) => w * (lines[i].share ?? 0) + w * 1e-3));
  let best = { total: -1, map: [] };
  const used = new Array(cells.length).fill(false);
  const map = new Array(lines.length).fill(-1);
  (function go(i, total) {
    if (i === lines.length) {
      if (total > best.total) best = { total, map: map.slice() };
      return;
    }
    // a line may also stay unassigned (-1): it fits no free cell
    for (let c = -1; c < cells.length; c++) {
      if (c >= 0 && used[c]) continue;
      if (c >= 0) used[c] = true;
      map[i] = c;
      go(i + 1, total + (c >= 0 ? values[i][c] : 0));
      if (c >= 0) used[c] = false;
    }
    map[i] = -1;
  })(0, 0);
  return { ...best, weights };
}

export function statLabel(key, piece) {
  if (key === "art") return piece?.weapon ? WEAPONS[piece.weapon].art : "<Weapon> DMG Boost";
  if (key === "minOtherPath") return "Min attack of another path";
  if (key === "mystic") return "Mystic Skill DMG Boost";
  return STATS[key]?.label ?? key;
}

export function cellLabel(cell, piece) {
  const [opts, alts] = cell;
  const a = opts.map((k) => statLabel(k, piece)).join(" / ");
  return alts.length ? `${a} (or ${alts.map((k) => statLabel(k, piece)).join(" / ")})` : a;
}

/** Recommended 6th line for this piece in this build: { keys, names, label } */
export function attuneTarget(piece, build) {
  if (["weapon", "disc", "pendant"].includes(piece.slot)) {
    return { kind: "stat", keys: ["physPen"], label: "Physical Penetration" };
  }
  if (!build.attune?.length) return null;
  return { kind: "armor", names: build.attune, label: build.attune.join(" or ") };
}

function gradeAttune(piece, build) {
  const target = attuneTarget(piece, build);
  const a = piece.attune;
  if (!target) return { target: null, verdict: a ? "info" : "none", text: a ? "No recommended 6th line for this build." : "" };
  if (!a || (!a.key && !a.name)) {
    return { target, verdict: "missing", text: `Attune it: ${target.label}.` };
  }
  if (target.kind === "stat") {
    if (a.key === "physPen") {
      const share = rollShare({ key: "physPen", value: a.value }, piece.tier);
      return { target, verdict: "good", share, text: "Physical Penetration: the right 6th line." };
    }
    if (a.key === "formlessPen") {
      return { target, verdict: "ok", text: "Formless Penetration works as a stopgap. Re-attune to Physical Penetration." };
    }
    return { target, verdict: "wrong", text: `Re-attune to ${target.label}.` };
  }
  const got = norm(a.name);
  const ok = target.names.some((n) => norm(n) === got || norm(n).includes(got) || got.includes(norm(n)));
  if (ok) {
    const cap = capOf("armorAtt", piece.tier);
    const share = a.value != null && cap ? Math.min(1, a.value / cap) : null;
    return { target, verdict: "good", share, text: "Right 6th line for this build." };
  }
  return { target, verdict: "wrong", text: `Re-attune to ${target.label}.` };
}

/**
 * Grade one piece against one build.
 * Returns { fits, score (0..1), template, lines[], openCells[], actions[], attune }
 */
export function gradePiece(piece, build, template = null) {
  const templates = template ? [template] : templatesFor(piece, build);
  if (!templates.length) {
    const what = piece.slot === "weapon" ? `${WEAPONS[piece.weapon]?.label ?? "This weapon"}` : piece.slot;
    return { fits: false, score: 0, reason: `${what} is not part of ${build.name}.`, lines: [], openCells: [], actions: [] };
  }
  const lines = piece.lines.slice(0, 5).map((l, i) => ({ ...l, index: i, share: rollShare(l, piece.tier) }));
  let best = null;
  for (const t of templates) {
    const r = bestAssignment(lines, t.lines, piece, build);
    if (!best || r.total > best.r.total) best = { t, r };
  }
  const { t, r } = best;
  const graded = lines.map((l, i) => {
    const cell = r.map[i];
    const weight = cell >= 0 ? r.weights[i][cell] : 0;
    let verdict;
    if (weight === 0) verdict = DEFENSIVE.has(l.key) ? "wasted" : "wrong";
    else if (l.share == null) verdict = "unknown";
    else if (l.value < typicalRoll(l.key, piece.tier)) verdict = "low"; // below the typical roll (75% of max)
    else verdict = weight === 1 ? "good" : "ok";
    return { ...l, cell, weight, verdict, value01: weight * (l.share ?? 0) };
  });
  const usedCells = new Set(graded.filter((l) => l.weight > 0).map((l) => l.cell));
  const openCells = t.lines.map((c, i) => ({ i, cell: c })).filter((c) => !usedCells.has(c.i));
  const score = graded.reduce((s, l) => s + l.value01, 0) / 5;
  return {
    fits: true,
    score,
    template: t,
    lines: graded,
    openCells,
    missingLines: Math.max(0, 5 - lines.length),
    actions: pieceActions(piece, graded, openCells),
    attune: gradeAttune(piece, build),
  };
}

/** What the player can do about this piece, most useful first. */
function pieceActions(piece, lines, openCells) {
  const actions = [];
  const wrong = lines.filter((l) => l.verdict === "wrong" || l.verdict === "wasted");
  const turned = lines.find((l) => l.turned);
  const want = openCells[0] ? cellLabel(openCells[0].cell, piece) : null;
  const gain = (l) => (1 - l.value01) / 5;

  if (wrong.length) {
    const retunable = wrong.filter((l) => !piece.relayed && l.index > 0 && (!turned || l.turned));
    if (retunable.length) {
      const l = retunable[0];
      actions.push({
        kind: "retune", gain: gain(l), line: l, into: want,
        text: `Retune line ${l.index + 1} (${statLabel(l.key)}) into ${want ?? "a stat your build uses"}.`,
      });
    }
    const stuck = wrong.length - (retunable.length ? 1 : 0);
    if (stuck > 0) {
      const [why, short] = piece.relayed ? ["relayed gear can't be retuned", "relayed, can't retune"]
        : turned ? ["its one retune is already used on another line", "retune already used"]
        : wrong.some((l) => l.index === 0) ? ["line 1 can't be retuned", "line 1 can't be retuned"]
        : ["a piece gets only one retune", "only one retune per piece"];
      actions.push({
        kind: "replace", gain: wrong.reduce((s, l) => s + gain(l), 0), stuck, short,
        lines: retunable.length ? wrong.filter((l) => l !== retunable[0]) : wrong,
        text: `${stuck} wrong line${stuck > 1 ? "s" : ""} stay${stuck > 1 ? "" : "s"} (${why}): replace this piece when a better base drops.`,
      });
    }
  }
  if (piece.lines.length < 5) {
    actions.push({ kind: "tune", gain: (5 - piece.lines.length) / 5, count: 5 - piece.lines.length, text: `Tune it: ${5 - piece.lines.length} line(s) not out yet.` });
  }
  const low = lines.filter((l) => l.verdict === "low");
  if (low.length) {
    actions.push({
      kind: piece.relayed ? "modulate" : "lowroll", lines: low,
      gain: low.reduce((s, l) => s + (1 - (l.share ?? 0)) * l.weight / 5, 0),
      text: piece.relayed
        ? `Modulate the low roll${low.length > 1 ? "s" : ""}: ${low.map((l) => statLabel(l.key)).join(", ")}.`
        : `Low roll${low.length > 1 ? "s" : ""}: ${low.map((l) => `${statLabel(l.key)} ${Math.round((l.share ?? 0) * 100)}%`).join(", ")}. Relaying a better copy fixes this.`,
    });
  }
  return actions.sort((a, b) => b.gain - a.gain);
}

// ---------- whole set: helpers ----------

function isAttr(key, build) {
  if (key === "maxVoid" || key === "minVoid") return 1;
  if (!isPathAttack(key)) return 0;
  const [mm, path] = key.split("_");
  if (path === build.path) return 1;
  return mm === "min" ? 1 : 0.5; // Max attack of another path is the weakest attribute line
}

function isAvoided(key, build) {
  for (const a of build.avoid) {
    if (a === key) return true;
    if (a === "attr" && (isPathAttack(key) || key === "maxVoid" || key === "minVoid")) return true;
    if (a === "minAttr" && (key.startsWith("min_") || key === "minVoid")) return true;
  }
  return false;
}

/** Which budget entry a stat line counts toward, with a weight (for the line counts of the stats table). */
export function budgetBucket(key, build) {
  const b = build.budget;
  if (key.startsWith("art_")) return b.art ? ["art", 1] : null;
  if (b[key]) return [key, 1];
  if (b.attr && isAttr(key, build)) return ["attr", isAttr(key, build)];
  if (b.pam && ["power", "agility", "momentum"].includes(key)) return ["pam", 1];
  return null;
}

export const BUDGET_LABEL = {
  attr: "Path or Formless attack", pam: "Power / Agility / Momentum", flex: "Flexible lines",
  art: "<Weapon> DMG Boost", mystic: "Mystic Skill DMG Boost",
};

// ---------- whole set: the build's 40-line plan, filled by the lines of all pieces ----------
//
// The plan says how many lines of each stat the set wants (build.budget), not which piece carries them:
// 2 Power on the Greaves and 2 Affinity on the Bracers is as good as the other way round. So every line of
// the set is assigned to one seat of the plan, picking the assignment with the highest total roll
// (a max-weight matching, solved as a min-cost flow). A line left without a seat is a wrong line:
// a stat the build doesn't use, or one the set already has enough of.

// Special lines only roll on some slots, and a retune never gives them.
const SPECIAL_SLOTS = { allMartial: ["disc", "pendant"], mystic: ["helmet", "chest"], boss: ["greaves", "bracers"] };
const SLOT_NAMES = { disc: "Disc", pendant: "Pendant", helmet: "Helmet", chest: "Chestpiece", greaves: "Greaves", bracers: "Bracers" };
const isSpecialSeat = (bucket) => bucket === "art" || bucket in SPECIAL_SLOTS;

/** Can a piece in this slot carry a line for this plan seat? */
function slotCanRoll(bucket, piece) {
  if (bucket === "art") return piece.slot === "weapon";
  if (SPECIAL_SLOTS[bucket]) return SPECIAL_SLOTS[bucket].includes(piece.slot);
  return true;
}

/** Map token of a template cell to the plan seat it stands for. */
function tokenBucket(token, build) {
  const b = build.budget;
  if (token === "minOtherPath") return "attr";
  if (b[token]) return token;
  if (["power", "agility", "momentum"].includes(token) && b.pam) return "pam";
  if (b.attr && isAttr(token, build)) return "attr";
  return token;
}

/** Plan seats a line can fill, with its weight in each: 1, or ALT_WEIGHT for a fallback the guide allows on this piece. */
function lineSeats(key, piece, build, templates) {
  const b = build.budget;
  const out = new Map();
  const put = (k, w) => { if (b[k] && w > (out.get(k) ?? 0)) out.set(k, w); };
  if (!key) return out;
  if (key.startsWith("art_")) {
    if (piece.slot === "weapon" && key === `art_${piece.weapon}`) put("art", 1);
    return out;
  }
  put(key, 1);
  const attr = isAttr(key, build);
  if (attr) put("attr", attr);
  if (["power", "agility", "momentum"].includes(key)) put("pam", 1);
  if (!DEFENSIVE.has(key) && !isAvoided(key, build)) put("flex", 1);
  for (const t of templates) {
    for (const [opts, alts] of t.lines) {
      if (!alts.some((a) => tokenMatches(a, key, piece, build))) continue;
      for (const o of opts) put(tokenBucket(o, build), ALT_WEIGHT);
    }
  }
  return out;
}

/**
 * Max-total assignment of items to seats. items: [Map(seat -> value)], caps: { seat: count }.
 * Min-cost flow by successive shortest paths (Bellman-Ford queue); the graph has at most ~50 nodes.
 * Returns the seat of each item, or null.
 */
export function assignSeats(items, caps) {
  const seats = Object.keys(caps);
  const n = items.length;
  const S = 0;
  const T = 1 + n + seats.length;
  const g = Array.from({ length: T + 1 }, () => []);
  const add = (u, v, cap, cost) => {
    g[u].push({ v, cap, cost, rev: g[v].length });
    g[v].push({ v: u, cap: 0, cost: -cost, rev: g[u].length - 1 });
  };
  items.forEach((opts, i) => {
    add(S, 1 + i, 1, 0);
    for (const [seat, value] of opts) {
      const j = seats.indexOf(seat);
      if (j >= 0 && value > 0) add(1 + i, 1 + n + j, 1, -value);
    }
  });
  seats.forEach((seat, j) => add(1 + n + j, T, caps[seat], 0));
  for (;;) {
    const dist = new Array(T + 1).fill(Infinity);
    const prev = new Array(T + 1).fill(null);
    const inQueue = new Array(T + 1).fill(false);
    dist[S] = 0;
    const queue = [S];
    while (queue.length) {
      const u = queue.shift();
      inQueue[u] = false;
      g[u].forEach((e, k) => {
        if (e.cap > 0 && dist[u] + e.cost < dist[e.v] - 1e-12) {
          dist[e.v] = dist[u] + e.cost;
          prev[e.v] = [u, k];
          if (!inQueue[e.v]) { inQueue[e.v] = true; queue.push(e.v); }
        }
      });
    }
    if (!(dist[T] < -1e-12)) break; // no assignment left that adds value
    for (let v = T; v !== S;) {
      const [u, k] = prev[v];
      const e = g[u][k];
      e.cap -= 1;
      g[v][e.rev].cap += 1;
      v = u;
    }
  }
  return items.map((_, i) => {
    const e = g[1 + i].find((x) => x.v > n && x.v < T && x.cap === 0);
    return e ? seats[e.v - 1 - n] : null;
  });
}

// ---------- retuning: what a retune can give ----------
// From greydust/where-builds-meet (data/retuning.json, src/gearRetuning.ts, src/gear.ts; checked 2026-12-21),
// matching the in-game Retuning Affix Library: every path has 6 outcomes, the same at every tier
// (Bellstrike paths: Power, Momentum, Max Physical, Max Bellstrike, Crit, Affinity; the others: Power, Agility,
// Min Physical, Max Physical, Max <path>, Crit). Weapons get Max Formless instead of the path attack.

/** The 6 stats a retune can give this piece for this build's path. */
export function retunePool(piece, build) {
  const attr = piece.slot === "weapon" ? "maxVoid" : `max_${build.path}`;
  return build.path === "bellstrike"
    ? ["power", "momentum", "maxPhys", attr, "crit", "affinity"]
    : ["power", "agility", "minPhys", "maxPhys", attr, "crit"];
}

// at most one line of each group among lines 2-5
const EXCLUSIVE_GROUPS = [
  (k) => k === "boss" || k === "vsPlayer",
  (k) => k === "minVoid" || /^min_/.test(k),
  (k) => k === "maxVoid" || /^max_/.test(k),
];

/**
 * Stats line `index` (0-based) of this piece can be retuned into: from the pool, not its own stat, and not repeating
 * a stat already on another of lines 2-5 (line 1, the initial line, doesn't count), one per exclusive group.
 */
export function retuneOptions(piece, lines, index, build) {
  const source = lines.find((l) => l.index === index);
  const others = lines.filter((l) => l.index > 0 && l.index !== index && l.key).map((l) => l.key);
  return retunePool(piece, build).filter((k) => k !== source?.key && !others.includes(k)
    && !EXCLUSIVE_GROUPS.some((inGroup) => inGroup(k) && others.some(inGroup)));
}

/**
 * Stats a brand-new line (Tune) can roll on this piece, at random: the slot's whole pool, not the 6-option retune pool.
 * From greydust/where-builds-meet data/gear.json (additionalAffixes + universalAdditionalAffixes, checked 2026-12-21).
 * Weapons roll Formless, never a path attack (that is relay-only); every slot can also roll the 4 defensive lines.
 */
export function tunePool(piece) {
  const common = ["power", "agility", "momentum", "minPhys", "maxPhys", "precision", "crit", "affinity"];
  const defensive = ["maxHp", "physDef", "body", "defense"];
  if (piece.slot === "weapon") {
    return [...common, "minVoid", "maxVoid", ...(STATS[`art_${piece.weapon}`] ? [`art_${piece.weapon}`] : []), ...defensive];
  }
  const attrs = PATHS.flatMap((p) => [`min_${p}`, `max_${p}`]);
  const special = { disc: ["allMartial"], pendant: ["allMartial"], helmet: ["mystic"], chest: ["mystic"],
    greaves: ["boss", "vsPlayer"], bracers: ["boss", "vsPlayer"] }[piece.slot] ?? [];
  return [...common, ...attrs, ...special, ...defensive];
}

/**
 * Can `key` join these lines as one of lines 2-5? Lines 2-5 never repeat a stat and hold one line per exclusive group;
 * line 1 (index 0) may repeat one of them. Made-up lines (index -1) count as lines 2-5, except that a made-up set
 * with no line 1 lets one of them stand in for it.
 */
export function canAddLine(lines, key) {
  const hasFirst = lines.some((l) => l.index === 0);
  const rest = lines.filter((l) => l.index !== 0 && l.key);
  const room = hasFirst ? 0 : 1;
  if (rest.filter((l) => l.key === key).length > room) return false;
  return EXCLUSIVE_GROUPS.every((inGroup) => !inGroup(key) || rest.filter((l) => inGroup(l.key)).length <= room);
}

/** Can this line of this piece still be retuned? (not relayed, not line 1, and the piece's one retune is free or on it) */
function canRetune(piece, line, lines) {
  if (piece.relayed || line.index === 0) return false;
  // only the [Turn] line can be retuned (again) once a piece has one; lines are compared by position,
  // since the graded copies of a line are different objects
  const turned = lines.find((l) => l.turned);
  return !turned || turned.index === line.index;
}

/**
 * Fit the lines of `units` ([{ piece, templates, lines }]) into the plan.
 * Returns { total (sum of weight x roll share over seated lines), lines: per unit, per line { seat, weight } }.
 */
function fitSet(units, build) {
  const refs = [];
  const items = [];
  units.forEach((u, ui) => u.lines.forEach((l, li) => {
    const share = rollShare(l, u.piece.tier);
    const opts = new Map();
    for (const [seat, w] of lineSeats(l.key, u.piece, build, u.templates)) {
      // a line of the stat itself always takes a seat before a fallback, whatever the rolls (+1);
      // then the higher roll; the small terms keep a line seated when its roll is unknown and, when a stat is
      // over the plan, leave out the line that can still be retuned (the one the player can act on)
      opts.set(seat, (w === 1 ? 1 : 0) + w * (share ?? 0) + w * 1e-3 + (canRetune(u.piece, l, u.lines) ? 0 : 1e-5));
    }
    refs.push({ ui, li, share, opts });
    items.push(opts);
  }));
  const seatOf = assignSeats(items, build.budget);
  const lines = units.map((u) => u.lines.map(() => ({ seat: null, weight: 0 })));
  let total = 0;
  refs.forEach((r, i) => {
    const seat = seatOf[i];
    if (!seat) return;
    const weight = lineSeats(units[r.ui].lines[r.li].key, units[r.ui].piece, build, units[r.ui].templates).get(seat);
    lines[r.ui][r.li] = { seat, weight };
    total += weight * (r.share ?? 0);
  });
  return { total, lines };
}

/** Seats of the plan still empty once `fit` is placed. */
function openSeats(fit, build) {
  const open = { ...build.budget };
  for (const per of fit.lines) for (const l of per) if (l.seat) open[l.seat] -= 1;
  return open;
}

/** A stat key that fills this seat, for a made-up max-roll line. */
function seatKey(seat, piece, build) {
  if (seat === "art") return piece.slot === "weapon" ? `art_${piece.weapon}` : null;
  if (seat === "pam") return ["power", "momentum", "agility"].find((k) => !isAvoided(k, build)) ?? "power";
  if (seat === "attr") return `max_${build.path}`;
  if (seat === "flex") return "maxPhys";
  return STATS[seat] ? seat : null;
}

function seatLabel(seat, piece) {
  if (seat === "art") return piece?.slot === "weapon" ? WEAPONS[piece.weapon].art : BUDGET_LABEL.art;
  return BUDGET_LABEL[seat] ?? statLabel(seat);
}

/** A made-up line at the best roll this piece can reach (94% on relayed gear). */
function maxLine(key, piece) {
  return { key, value: capOf(key, piece.tier) * (piece.relayed ? RELAY_SHARE : 1), turned: false, index: -1 };
}

/**
 * Best seat to add one made-up max-roll line to `unit` (special seats only if `special`), given the rest of the set.
 * Returns { seat, total } or null.
 */
function bestAddition(units, ui, build, special) {
  const u = units[ui];
  let best = null;
  for (const seat of Object.keys(build.budget)) {
    if (!slotCanRoll(seat, u.piece) || (!special && isSpecialSeat(seat))) continue;
    const key = seatKey(seat, u.piece, build);
    if (!key || !capOf(key, u.piece.tier) || !canAddLine(u.lines, key)) continue;
    const trial = units.map((x, i) => (i === ui ? { ...x, lines: [...x.lines, maxLine(key, x.piece)] } : x));
    const total = fitSet(trial, build).total;
    // ties go to a special seat: only a few slots can fill it
    if (!best || total > best.total + 1e-9 || (Math.abs(total - best.total) < 1e-9 && isSpecialSeat(seat) && !isSpecialSeat(best.seat))) {
      best = { seat, total, units: trial };
    }
  }
  return best;
}

// ---------- what to do with each piece ----------

export const VERDICTS = {
  keep: "Keep",
  tune: "Tune",
  temporary: "Temporary",
  replace: "Replace",
};

// a relay that adds less than this (in plan seats; 0.4 = +1% of the set) is reported, not recommended
const RELAY_MIN_GAIN = 0.4;

const pct = (share) => `${Math.round((share ?? 0) * 100)}%`;
const plural = (n, word) => `${n} ${word}${n > 1 ? "s" : ""}`;

/**
 * Grade the whole gear set. `pieces` may hold fewer than 8 pieces.
 * Returns { overall (0..1), partial, relayedBis, pieces[], budget[], wasted[], verdicts[], open, complete }
 *   pieces[]: per piece { fits, score, lines (seat, weight, verdict, reason), actions[], wanted[], attune }
 *   verdicts[]: per piece { piece, score, tag (keep | tune | temporary | replace), gain (set %), notes[] },
 *     Keep first, then the biggest gain.
 */
export function gradeSet(pieces, build) {
  // per piece: does it belong to the build, which template (Bolt's two spears take one each), 6th line
  const usedTemplates = new Set();
  const graded = pieces.map((p) => {
    const options = templatesFor(p, build).filter((t) => !usedTemplates.has(t));
    const g = options.length ? gradePiece(p, build, options[0]) : gradePiece(p, build);
    if (g.template) usedTemplates.add(g.template);
    return { piece: p, ...g };
  });

  const units = [];
  for (const g of graded) {
    if (!g.fits) continue;
    const lines = g.piece.lines.slice(0, 5).map((l, i) => ({ ...l, index: l.origIndex ?? i })).filter((l) => l.key);
    units.push({ g, piece: g.piece, templates: [g.template], lines });
  }
  const fit = fitSet(units, build);
  const base = fit.total;
  const open = openSeats(fit, build);

  // lines: seated or not, and why
  units.forEach((u, ui) => {
    const g = u.g;
    g.lines = u.lines.map((l, li) => {
      const { seat, weight } = fit.lines[ui][li];
      const share = rollShare(l, u.piece.tier);
      let verdict;
      let reason = "";
      if (!seat) {
        verdict = DEFENSIVE.has(l.key) ? "wasted" : "wrong";
        const direct = [...lineSeats(l.key, u.piece, build, u.templates)].filter(([, w]) => w === 1).map(([seat]) => seat);
        reason = l.key === "vsPlayer" ? "PvP line, no damage against monsters or bosses"
          : DEFENSIVE.has(l.key) ? "defensive line, no damage"
          : direct.length ? `the set already has the ${build.budget[direct[0]]} ${seatLabel(direct[0], u.piece)} lines the plan wants`
          : isAvoided(l.key, build) ? "this build avoids it" : "not in this build's plan";
      } else if (share == null) verdict = "unknown";
      else if (l.value < typicalRoll(l.key, u.piece.tier)) verdict = "low";
      else verdict = weight === 1 ? "good" : "ok";
      return { ...l, seat, weight, share, verdict, reason, value01: seat ? weight * (share ?? 0) : 0 };
    });
    g.score = g.lines.reduce((s, l) => s + l.value01, 0) / 5;
  });

  // a special line the set misses goes to the weakest pieces that can roll it (one piece per missing line)
  const needsOf = new Map();
  for (const [seat, n] of Object.entries(open)) {
    if (n <= 0 || !(seat in SPECIAL_SLOTS)) continue;
    const who = units.filter((u) => slotCanRoll(seat, u.piece)).sort((a, b) => a.g.score - b.g.score).slice(0, n);
    for (const u of who) {
      (needsOf.get(u) ?? needsOf.set(u, []).get(u)).push(
        `Set needs ${seatLabel(seat)} ×${n}: only ${SPECIAL_SLOTS[seat].map((x) => SLOT_NAMES[x]).join(" / ")} roll it, never from a retune. Look for a copy with it.`);
    }
  }

  // what can be done with each piece, and how much the set gains (every gain is a fresh fit of the whole set)
  const verdicts = [];
  const setTier = Math.max(...units.map((u) => u.piece.tier ?? 0));
  units.forEach((u, ui) => {
    const g = u.g;
    const wrong = g.lines.filter((l) => !l.seat);
    const retunable = wrong.filter((l) => canRetune(u.piece, l, u.lines));
    const actions = [];
    const without = (ls) => units.map((x, i) => (i === ui ? { ...x, lines: x.lines.filter((l) => !ls.includes(l)) } : x));

    // retune: the best (wrong line, allowed outcome) pair, at its max roll, judged by a fresh fit of the whole set
    let retuned = null;
    for (const l of retunable) {
      for (const key of retuneOptions(u.piece, u.lines, l.index, build)) {
        const trial = units.map((x, i) => (i === ui ? { ...x, lines: x.lines.map((y) =>
          y.index === l.index ? { ...y, key, value: capOf(key, x.piece.tier), turned: true } : y) } : x));
        const total = fitSet(trial, build).total;
        if (total > base + 1e-6 && (!retuned || total > retuned.total + 1e-9)) retuned = { line: l, key, total };
      }
    }
    if (retuned) {
      const options = retuneOptions(u.piece, u.lines, retuned.line.index, build).map((k) => statLabel(k, u.piece));
      actions.push({ kind: "retune", gain: retuned.total - base,
        text: `${retuned.line.turned ? "Retune again" : "Retune"} ${statLabel(retuned.line.key)} (line ${retuned.line.index + 1})`
          + ` into ${statLabel(retuned.key, u.piece)} if you have retunes left (this line can become: ${options.join(", ")}).` });
    }
    // lines not out yet
    const missing = Math.max(0, 5 - u.lines.length);
    if (missing) {
      // each new line is random from the slot's pool: list the stats that help, the best case and the average
      let trial = units;
      let cur = base;
      let avg = 0;
      let first = null;
      for (let k = 0; k < missing; k++) {
        const lines = trial[ui].lines;
        const outcomes = tunePool(u.piece).filter((key) => capOf(key, u.piece.tier) && canAddLine(lines, key)).map((key) => {
          const add = (value) => trial.map((x, i) => (i === ui ? { ...x, lines: [...x.lines, { key, value, turned: false, index: -1 }] } : x));
          const best = add(capOf(key, u.piece.tier));
          return { key, best, top: fitSet(best, build).total, typical: fitSet(add(typicalRoll(key, u.piece.tier)), build).total };
        });
        if (!outcomes.length) break;
        avg += outcomes.reduce((sum, o) => sum + o.typical - cur, 0) / outcomes.length;
        const pick = outcomes.reduce((a, b) => (b.top > a.top ? b : a));
        if (!first) first = outcomes;
        trial = pick.best;
        cur = pick.top;
      }
      const helps = (first ?? []).filter((o) => o.top > base + 1e-6).sort((a, b) => b.top - a.top);
      const setPct = (seats) => `${((Math.max(0, seats) / 40) * 100).toFixed(1)}%`;
      actions.push({ kind: "tune", gain: cur - base,
        text: `Tune ${plural(missing, "more line")}: each is random from ${first?.length ?? 0} stats`
          + (helps.length ? `; ${helps.length} help this set (${helps.map((o) => statLabel(o.key, u.piece)).join(", ")}).`
            + ` Best case +${setPct(cur - base)}, ${avg / 40 < 0.0005 ? "under +0.1%" : `about +${setPct(avg)}`} on average.`
            : ", none of which helps this set.") });
    }
    // low rolls on seated lines: modulate (relayed) or relay a better copy
    const low = g.lines.filter((l) => l.verdict === "low");
    if (low.length) {
      const raised = units.map((x, i) => (i === ui ? { ...x, lines: x.lines.map((l) =>
        low.some((w) => w.index === l.index) ? { ...l, value: capOf(l.key, x.piece.tier) * RELAY_SHARE } : l) } : x));
      actions.push({ kind: u.piece.relayed ? "modulate" : "lowroll", gain: fitSet(raised, build).total - base,
        text: u.piece.relayed
          ? `Modulate ${low.map((l) => `${statLabel(l.key)} (${pct(l.share)})`).join(", ")}.`
          : `Low roll: ${low.map((l) => `${statLabel(l.key)} ${pct(l.share)}`).join(", ")}.` });
    }
    // wrong lines no retune can fix
    const stuck = wrong.filter((l) => l !== retuned?.line);
    if (stuck.length) {
      // why a retune can't reach it: game rules only (whether retunes are left is up to the player)
      const turnedLine = u.lines.find((l) => l.turned);
      const why = u.piece.relayed ? "relayed gear can't be retuned"
        : !retuned && retunable.length ? "none of the stats a retune can give here helps the set"
        : stuck.some((l) => l.index === 0) ? "line 1 can't be retuned"
        : turnedLine ? `only the [Turn] line (line ${turnedLine.index + 1}) can be retuned`
        : "a piece has only one [Turn] line, used by the retune above";
      actions.push({ kind: "stuck", count: stuck.length,
        text: `${stuck.length > 1 ? "Wrong lines" : "Wrong line"}: ${stuck.map((l) => `${statLabel(l.key)} (${l.reason})`).join("; ")}. A retune can't fix it: ${why}.` });
    }
    // relay: same lines, every one modulated to 94% of the set's top tier (greydust's relay preview).
    // A relayed piece can't be tuned or retuned any more, so retune first when that helps.
    if (!u.piece.relayed && !missing && u.lines.length) {
      const tier = setTier;
      const relay = (lines) => units.map((x, i) => (i === ui ? { ...x, piece: { ...x.piece, relayed: true, tier },
        lines: lines.map((l) => (l.key && capOf(l.key, tier) ? { ...l, value: capOf(l.key, tier) * RELAY_SHARE } : l)) } : x));
      const now = fitSet(relay(u.lines), build).total;
      const after = retuned ? fitSet(relay(u.lines.map((l) => (l.index === retuned.line.index
        ? { ...l, key: retuned.key, value: capOf(retuned.key, u.piece.tier), turned: true } : l))), build).total : -Infinity;
      const ref = retuned ? retuned.total : base; // relay gain on top of the retune, if any
      const total = retuned ? after : now;
      const gain = total - ref;
      const moved = u.lines.filter((l) => l.key && capOf(l.key, tier) && Number.isFinite(l.value)
        && Math.abs(capOf(l.key, tier) * RELAY_SHARE - l.value) >= 0.05);
      const show = (l) => `${statLabel(l.key, u.piece)} ${l.value}→${+(capOf(l.key, tier) * RELAY_SHARE).toFixed(1)}`;
      const up = moved.filter((l) => l.value < capOf(l.key, tier) * RELAY_SHARE);
      const down = moved.filter((l) => l.value > capOf(l.key, tier) * RELAY_SHARE);
      const change = [up.length && `raises ${up.map(show).join(", ")}`, down.length && `lowers ${down.map(show).join(", ")}`]
        .filter(Boolean).join("; ");
      const where = tier > u.piece.tier ? ` to Tier ${tier}` : "";
      if (gain >= RELAY_MIN_GAIN) {
        actions.push({ kind: "relay", gain,
          text: `${retuned ? "After the retune, relay" : "Relay"}${where} and modulate every line to 94% (${change}).`
            + " A relayed piece can't be tuned or retuned any more." });
      } else {
        actions.push({ kind: "norelay", gain: 0,
          text: gain > 1e-6 ? `Relay${where}: little gain (+${((gain / 40) * 100).toFixed(1)}% after modulating every line to 94%).`
            : `Don't relay${where}: ${down.length ? `${plural(down.length, "line")} already roll${down.length > 1 ? "" : "s"} above 94% and relaying lowers ${down.length > 1 ? "them" : "it"}` : "it doesn't help this set"}.` });
      }
    }
    // a better copy of this piece: the rest of the set stays, this slot gets the 5 best lines it can roll
    let copy = without(u.lines);
    for (let k = 0; k < 5; k++) copy = bestAddition(copy, ui, build, true)?.units ?? copy;
    const copyGain = Math.max(0, fitSet(copy, build).total - base);
    const needs = needsOf.get(u) ?? [];

    const fixable = actions.filter((a) => ["retune", "tune", "modulate", "relay"].includes(a.kind));
    let tag;
    if (stuck.length >= 2) tag = "replace";
    else if (fixable.length) tag = "tune";
    else if (stuck.length || needs.length) tag = "temporary";
    else tag = "keep";
    const notes = actions.map((a) => a.text);
    if (tag !== "keep" && tag !== "tune") notes.push(...needs);
    if (tag === "keep" && !actions.some((a) => a.kind !== "norelay")) notes.unshift("Every line fills a seat of your build's plan.");
    const gainLines = tag === "tune" ? fixable.reduce((s, a) => s + a.gain, 0) : tag === "keep" ? 0 : copyGain;
    g.actions = actions;
    g.verdict = tag;
    g.notes = notes;
    g.wanted = Object.entries(open).filter(([seat, n]) => n > 0 && slotCanRoll(seat, u.piece))
      .map(([seat, n]) => `${seatLabel(seat, u.piece)} ×${n}${isSpecialSeat(seat) ? " (drop only)" : ""}`);
    verdicts.push({ piece: u.piece, score: g.score, tag, gain: Math.max(0, gainLines) / 40, notes });
  });
  for (const g of graded) {
    if (g.fits) continue;
    g.actions = [];
    g.wanted = [];
    g.notes = [g.reason];
    verdicts.push({ piece: g.piece, score: 0, tag: "replace", gain: 0, notes: [g.reason] });
  }
  verdicts.sort((a, b) => (b.tag === "keep") - (a.tag === "keep") || b.gain - a.gain || b.score - a.score);

  const overall = base / 40;
  const fitting = graded.filter((g) => g.fits);
  const partial = fitting.length ? fitting.reduce((s, g) => s + g.score, 0) / fitting.length : 0;

  // line counts per stat against the plan (the stats table): raw counts, so a surplus shows as "over"
  const have = {};
  const gearPct = {}; // capped rate stats: their total % from gear lines
  for (const g of graded) {
    for (const l of g.piece.lines) {
      if (!l.key) continue;
      if (PANEL_CAPS[l.key] && Number.isFinite(l.value)) gearPct[l.key] = (gearPct[l.key] ?? 0) + l.value;
      const bucket = budgetBucket(l.key, build);
      if (bucket) have[bucket[0]] = (have[bucket[0]] ?? 0) + bucket[1];
      else if (build.budget.flex && !DEFENSIVE.has(l.key) && !isAvoided(l.key, build)) have.flex = (have.flex ?? 0) + 1;
    }
  }
  // wasted: the lines the whole-set fit left without a seat
  const wasted = units.flatMap((u) => u.g.lines.filter((l) => !l.seat)
    .map((l) => ({ key: l.key, label: statLabel(l.key), slot: u.piece, reason: l.reason })));
  const budget = Object.entries(build.budget).map(([key, want]) => {
    const got = have[key] ?? 0;
    const diff = got - want;
    const status = diff <= -0.5 ? "missing" : diff >= 0.5 ? "over" : "ok";
    return { key, label: BUDGET_LABEL[key] ?? statLabel(key), want, got, diff, status,
      cap: PANEL_CAPS[key] ?? null, gearPct: PANEL_CAPS[key] ? Math.round((gearPct[key] ?? 0) * 10) / 10 : null };
  });

  return {
    overall, partial, relayedBis: RELAY_SHARE, complete: pieces.length >= 8,
    pieces: graded, budget, wasted, verdicts, open,
  };
}
