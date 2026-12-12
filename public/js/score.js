// Gear rating engine. Pure functions, no DOM: used by the page and by the tests.
//
// A piece is { slot, weapon, tier, rarity, relayed, lines: [{ key, value, turned }], attune: { key, name, value } | null }
//   slot: weapon | disc | pendant | helmet | chest | greaves | bracers; weapon: a WEAPONS key when slot = weapon.
// A build comes from data/builds.js.

import { STATS, capOf, typicalRoll, RELAY_SHARE, WEAPONS, norm } from "./data/stats.js";

export const ALT_WEIGHT = 0.85; // a fallback line ("or …" in the guide) is worth 85% of a preferred one
const DEFENSIVE = new Set(["body", "defense", "maxHp", "physDef"]);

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

// ---------- what to do with each piece ----------

export const VERDICTS = {
  keep: "Keep",
  tune: "Tune",
  temporary: "Temporary",
  replace: "Replace",
};

const pct = (share) => `${Math.round((share ?? 0) * 100)}%`;

/**
 * One verdict per graded piece: { tag, gain (set % it can add, 0..1), notes[] }.
 *   keep: every line fits; tune: something can be fixed on this piece (retune, tune, modulate);
 *   temporary: one wrong line that can't be retuned, wear it until a better piece drops;
 *   replace: two or more wrong lines that can't be retuned, or the piece isn't part of the build.
 */
export function pieceVerdict(g) {
  if (!g.fits) return { tag: "replace", gain: 0, notes: [g.reason] };
  const by = Object.fromEntries(g.actions.map((a) => [a.kind, a]));
  const notes = [];
  if (by.retune) notes.push(`Retune ${statLabel(by.retune.line.key)} (line ${by.retune.line.index + 1}) into ${by.retune.into ?? "a stat your build uses"}.`);
  if (by.tune) notes.push(`Tune ${by.tune.count} more line${by.tune.count > 1 ? "s" : ""}.`);
  if (by.modulate) notes.push(`Modulate ${by.modulate.lines.map((l) => `${statLabel(l.key)} (${pct(l.share)})`).join(", ")}.`);
  if (by.replace) notes.push(`Wrong line${by.replace.stuck > 1 ? "s" : ""}: ${by.replace.lines.map((l) => statLabel(l.key)).join(", ")} (${by.replace.short}).`);
  if (by.lowroll) notes.push(`Low roll: ${by.lowroll.lines.map((l) => `${statLabel(l.key)} ${pct(l.share)}`).join(", ")}.`);

  const fixable = ["retune", "tune", "modulate"].filter((k) => by[k]);
  let tag;
  if (by.replace?.stuck >= 2) tag = "replace";
  else if (fixable.length) tag = "tune";
  else if (by.replace) tag = "temporary";
  else tag = "keep";
  if (tag === "keep" && !notes.length) notes.push("Every line fits your build.");

  // set % this piece can still add: the fixes on it, or a perfect copy for a piece to swap out
  const gain = tag === "tune" ? fixable.reduce((s, k) => s + by[k].gain, 0)
    : tag === "keep" ? 0
    : 1 - g.score;
  return { tag, gain: Math.min(gain, 1 - g.score) / 8, notes };
}

// ---------- whole set ----------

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

/** Which budget entry a stat line counts toward, with a weight. */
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

/**
 * Grade the whole gear set. `pieces` may hold fewer than 8 pieces.
 * Returns { overall (0..1), relayedBis, pieces[], budget[], wasted[], actions[], complete }
 */
export function gradeSet(pieces, build) {
  // two weapons of the same type (Bolt's two spears) each take one template
  const usedTemplates = new Set();
  const graded = pieces.map((p) => {
    const options = templatesFor(p, build).filter((t) => !usedTemplates.has(t));
    const g = options.length ? gradePiece(p, build, options[0]) : gradePiece(p, build);
    if (g.template) usedTemplates.add(g.template);
    return { piece: p, ...g };
  });
  const fitting = graded.filter((g) => g.fits);
  const overall = fitting.length ? fitting.reduce((s, g) => s + g.score, 0) / 8 : 0;
  const partial = fitting.length ? fitting.reduce((s, g) => s + g.score, 0) / fitting.length : 0;

  // line budget: what the set has vs what the build wants
  // `have` counts lines (missing / overused)
  const have = {};
  const wasted = [];
  for (const g of graded) {
    for (const l of g.piece.lines) {
      const units = 1;
      const bucket = budgetBucket(l.key, build);
      if (bucket) {
        have[bucket[0]] = (have[bucket[0]] ?? 0) + units * bucket[1];
      } else if (DEFENSIVE.has(l.key) || isAvoided(l.key, build)) {
        wasted.push({ key: l.key, label: statLabel(l.key), slot: g.piece, reason: DEFENSIVE.has(l.key) ? "defensive line, no damage" : "this build avoids it" });
      } else if (build.budget.flex) {
        have.flex = (have.flex ?? 0) + units;
      } else {
        wasted.push({ key: l.key, label: statLabel(l.key), slot: g.piece, reason: "not in this build's plan" });
      }
    }
  }
  // always against the full 40-line plan, however many pieces are in
  const budget = Object.entries(build.budget).map(([key, want]) => {
    const got = have[key] ?? 0;
    const diff = got - want;
    const status = diff <= -0.5 ? "missing" : diff >= 0.5 ? "over" : "ok";
    return { key, label: BUDGET_LABEL[key] ?? statLabel(key), want, got, diff, status };
  });

  const actions = graded
    .filter((g) => g.fits)
    .flatMap((g) => g.actions.map((a) => ({ ...a, piece: g.piece, setGain: a.gain / 8 })))
    .sort((a, b) => b.setGain - a.setGain);

  return {
    overall, partial, relayedBis: RELAY_SHARE, complete: pieces.length >= 8,
    pieces: graded, budget, wasted, actions,
    verdicts: verdictOrder(graded),
  };
}

/** Every piece's verdict: Keep first (best piece first), then the rest by how much the set gains. */
function verdictOrder(graded) {
  const rows = graded.map((g) => ({ piece: g.piece, score: g.score, ...pieceVerdict(g) }));
  return rows.sort((a, b) =>
    (b.tag === "keep") - (a.tag === "keep") || b.gain - a.gain || b.score - a.score);
}
