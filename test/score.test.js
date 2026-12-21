import { test } from "node:test";
import assert from "node:assert/strict";
import { BUILDS } from "../public/js/data/builds.js";
import { capOf, typicalRoll } from "../public/js/data/stats.js";
import { gradePiece, gradeSet, rollShare, assignSeats, retuneOptions, tunePool, canAddLine } from "../public/js/score.js";
import { toPiece, resolveStat, lineText } from "../public/js/parse.js";

const build = (id) => BUILDS.find((b) => b.id === id);

// A real finished Tier 100 helm, all lines relayed (94% of max): best in slot for Bamboocut Dust, Min Build.
const helm = {
  slot: "helmet", tier: 100, relayed: false, lines: [
    { key: "precision", value: 8.8 },
    { key: "minPhys", value: 85.2, turned: true },
    { key: "agility", value: 54.0 },
    { key: "crit", value: 9.7 },
    { key: "max_bamboocut", value: 48.3 },
  ],
  attune: { key: null, name: "Everspring Umbrella - Martial Art Skill DMG Boost", value: 6.1 },
};

test("every build has 8 pieces of 5 cells and a 40-line budget", () => {
  assert.equal(BUILDS.length, 24);
  for (const b of BUILDS) {
    assert.equal(b.pieces.length, 8, b.id);
    for (const p of b.pieces) assert.equal(p.lines.length, 5, `${b.id} ${p.slot}`);
    assert.equal(Object.values(b.budget).reduce((s, n) => s + n, 0), 40, b.id);
  }
});

test("roll share is value over the tier max", () => {
  assert.equal(capOf("maxPhys", 100), 90.6);
  assert.ok(Math.abs(rollShare({ key: "minPhys", value: 85.2 }, 100) - 0.94) < 0.005);
  assert.equal(rollShare({ key: "crit", value: 99 }, 100), 1, "clamped at 1");
});

test("the BIS helm grades about 94% for Dust Min with every line fitting", () => {
  const g = gradePiece(helm, build("bamboocut-dust-min"));
  assert.ok(g.fits);
  assert.ok(g.score > 0.93 && g.score < 0.95, `score ${g.score}`);
  assert.ok(g.lines.every((l) => l.verdict === "good"), JSON.stringify(g.lines.map((l) => l.verdict)));
  assert.equal(g.actions.length, 0);
  assert.equal(g.attune.verdict, "good");
});

test("the same helm is poor for Dust Max: Min attack and Agility are the wrong stats there", () => {
  const g = gradePiece(helm, build("bamboocut-dust-max"));
  assert.ok(g.score < 0.75, `score ${g.score}`);
  const wrong = g.lines.filter((l) => l.verdict === "wrong").map((l) => l.key);
  assert.ok(wrong.includes("minPhys"), JSON.stringify(wrong));
});

test("a wrong line on a retunable piece suggests a retune, on relayed gear a replacement", () => {
  const piece = {
    slot: "greaves", tier: 100, relayed: false, lines: [
      { key: "power", value: 54 }, { key: "maxPhys", value: 85 }, { key: "boss", value: 3.6 },
      { key: "affinity", value: 5 }, { key: "crit", value: 9.8 },
    ],
  };
  const b = build("bamboocut-kite-max");
  const g = gradePiece(piece, b);
  assert.equal(g.lines.find((l) => l.key === "affinity").verdict, "wrong");
  assert.equal(g.actions[0].kind, "retune");
  assert.match(g.actions[0].text, /line 4/);

  const relayed = gradePiece({ ...piece, relayed: true }, b);
  assert.equal(relayed.actions[0].kind, "replace");
  assert.match(relayed.actions[0].text, /relayed/);
});

test("a second wrong line cannot be retuned once the piece has used its retune", () => {
  const piece = {
    slot: "greaves", tier: 100, relayed: false, lines: [
      { key: "power", value: 54 }, { key: "maxPhys", value: 85, turned: true }, { key: "boss", value: 3.6 },
      { key: "affinity", value: 5 }, { key: "momentum", value: 50 },
    ],
  };
  const g = gradePiece(piece, build("bamboocut-dust-max"));
  assert.ok(g.actions.every((a) => a.kind !== "retune"), JSON.stringify(g.actions));
  assert.ok(g.actions.some((a) => a.kind === "replace" && /already used/.test(a.text)));
});

test("a weapon the build does not use does not fit", () => {
  const g = gradePiece({ slot: "weapon", weapon: "sword", tier: 100, lines: [] }, build("bamboocut-dust-max"));
  assert.equal(g.fits, false);
});

test("the art line only counts on its own weapon", () => {
  const b = build("bamboocut-dust-max");
  const umbrella = { slot: "weapon", weapon: "umbrella", tier: 100, lines: [{ key: "art_umbrella", value: 7 }] };
  assert.ok(gradePiece(umbrella, b).lines[0].weight === 1);
  const dart = { slot: "weapon", weapon: "ropeDart", tier: 100, lines: [{ key: "art_umbrella", value: 7 }] };
  assert.equal(gradePiece(dart, b).lines[0].weight, 0);
});

test("the set budget reports missing and overused stats", () => {
  const b = build("bamboocut-dust-min");
  const pieces = ["helmet", "chest", "greaves", "bracers", "disc", "pendant"].map((slot) => ({
    slot, tier: 100, lines: [
      { key: "minPhys", value: 90.6 }, { key: "agility", value: 57.4 }, { key: "agility", value: 57.4 },
      { key: "power", value: 57.4 }, { key: "crit", value: 10.4 },
    ],
  }));
  pieces.push(
    { slot: "weapon", weapon: "umbrella", tier: 100, lines: [{ key: "minPhys", value: 90.6 }] },
    { slot: "weapon", weapon: "ropeDart", tier: 100, lines: [{ key: "minPhys", value: 90.6 }] },
  );
  const r = gradeSet(pieces, b);
  const row = (k) => r.budget.find((x) => x.key === k);
  assert.equal(row("agility").status, "over"); // 12 lines vs 8 wanted
  assert.equal(row("minPhys").status, "missing"); // 8 lines vs 12 wanted
  assert.equal(row("boss").status, "missing");
  assert.ok(r.wasted.some((w) => w.key === "power"), "Power is on the avoid list for Min builds");
  assert.ok(r.overall > 0 && r.overall < 1);
});

test("Bolt's two spears each take one spear template", () => {
  const b = build("bellstrike-bolt-max");
  const spear = { slot: "weapon", weapon: "spear", tier: 100, lines: [{ key: "maxPhys", value: 90 }] };
  const r = gradeSet([spear, { ...spear }], b);
  assert.notEqual(r.pieces[0].template, r.pieces[1].template);
});

test("tooltip text resolves to stat keys, typos included", () => {
  assert.equal(resolveStat("Max Physical Attack"), "maxPhys");
  assert.equal(resolveStat("[Turn]Max Physical Attack"), "maxPhys");
  assert.equal(resolveStat("Sword DMG Boost"), "art_sword"); // wording since the 2026 retranslation
  assert.equal(resolveStat("Art of Sword DMG Boost"), "art_sword");
  assert.equal(resolveStat("Max Void Attack"), "maxVoid");
  assert.equal(resolveStat("Critlcal Rate"), "crit");
  assert.equal(resolveStat("Art of Mo Blade DMG Boost"), "art_moBlade");
  assert.equal(resolveStat("Gauntlets Martial Art DMG Boost"), "art_gauntlets");
  assert.equal(resolveStat("DMG Boost Vs. Boss Units"), "boss");
  assert.equal(resolveStat("Banana Throw"), null);
});

test("a model reading becomes a piece", () => {
  const { piece, problems } = toPiece({
    item_name: "Mirage Keening", slot: "Weapon - Mo Blade", weapon_type: "Mo Blade", tier: "Tier 96", rarity: "gold",
    relayed: false,
    lines: [
      { name: "Max Physical Attack", value: "55.0" },
      { name: "Art of Mo Blade DMG Boost", value: "6.0%" },
      { name: "[Turn]Max Physical Attack", value: "77.8" },
      { name: "Critical Rate", value: "8.8%" },
      { name: "Max Void Attack", value: "40.6" },
    ],
    attunement: { name: "Physical Penetration", value: "10.0" },
  });
  assert.deepEqual(problems, []);
  assert.equal(piece.slot, "weapon");
  assert.equal(piece.weapon, "moBlade");
  assert.equal(piece.tier, 96);
  assert.equal(piece.lines[2].turned, true);
  assert.equal(piece.lines[1].key, "art_moBlade");
  assert.equal(piece.lines[1].value, 6);
  assert.equal(piece.attune.key, "physPen");
});

// A real Bellstrike Splendor (Max) set, Tier 100: 9 Power lines, 6 Affinity, no Vs. Boss.
const L = (key, value, turned = false) => ({ key, value, turned });
function splendorSet() {
  return [
    { slot: "weapon", weapon: "spear", tier: 100, lines: [L("maxPhys", 86.1), L("maxVoid", 50.1), L("affinity", 4.8), L("momentum", 57.4, true), L("power", 56.2)] },
    { slot: "weapon", weapon: "sword", tier: 100, lines: [L("momentum", 56), L("maxPhys", 90.6, true), L("power", 57.4), L("maxVoid", 51.4), L("art_sword", 7.4)] },
    { slot: "disc", tier: 100, lines: [L("maxPhys", 76.8), L("maxPhys", 87.4), L("allMartial", 3.6), L("minPhys", 82.3), L("power", 57.4, true)] },
    { slot: "pendant", tier: 100, relayed: true, lines: [L("maxPhys", 85.2), L("momentum", 54), L("affinity", 4.9), L("maxPhys", 85.2), L("max_bellstrike", 48.3)] },
    { slot: "helmet", tier: 100, lines: [L("affinity", 4.4), L("mystic", 11.4), L("maxPhys", 83.2), L("power", 57.4, true), L("momentum", 57.2)] },
    { slot: "chest", tier: 100, lines: [L("affinity", 5), L("affinity", 5.1), L("power", 57.1), L("maxPhys", 85.3), L("momentum", 54)] },
    { slot: "greaves", tier: 100, lines: [L("power", 46.2), L("momentum", 55.9), L("power", 57.4, true), L("affinity", 4.9), L("max_bellstrike", 47.4)] },
    { slot: "bracers", tier: 100, lines: [L("power", 44.2), L("power", 52.7), L("maxPhys", 90.6, true), L("max_bellstrike", 51.3)] },
  ];
}
const pieceOf = (r, slot) => r.pieces.find((g) => g.piece.slot === slot);
const verdictOf = (r, slot) => r.verdicts.find((v) => v.piece.slot === slot);

test("assignSeats picks the assignment with the highest total", () => {
  const items = [new Map([["a", 1], ["b", 0.9]]), new Map([["a", 0.8]])];
  assert.deepEqual(assignSeats(items, { a: 1, b: 1 }), ["b", "a"]); // 0.9 + 0.8 beats 1 + nothing
  assert.deepEqual(assignSeats([new Map([["a", 1]]), new Map([["a", 0.5]])], { a: 1 }), ["a", null]);
});

test("the set is graded as a whole: a stat the set still lacks is never a wrong line", () => {
  const r = gradeSet(splendorSet(), build("bellstrike-splendor-max"));
  // the set has 9 of the 10 Power lines it wants, so both Greaves Power lines count
  assert.ok(pieceOf(r, "greaves").lines.filter((l) => l.key === "power").every((l) => l.seat === "power"));
  // a real Power line takes its seat before a fallback line with a higher roll
  assert.ok(pieceOf(r, "bracers").lines.filter((l) => l.key === "power").every((l) => l.seat === "power"));
  // 6 Affinity for 5 seats: exactly one is left out, and it says why
  const aff = r.pieces.flatMap((g) => g.lines).filter((l) => l.key === "affinity");
  assert.equal(aff.filter((l) => !l.seat).length, 1);
  assert.match(aff.find((l) => !l.seat).reason, /already has the 5 Affinity Rate/);
});

test("where a stat sits doesn't matter, only the set's totals", () => {
  const b = build("bellstrike-splendor-max");
  const a = splendorSet();
  const swapped = splendorSet();
  const g = swapped.find((p) => p.slot === "greaves");
  const c = swapped.find((p) => p.slot === "chest");
  [g.lines[3], c.lines[2]] = [c.lines[2], g.lines[3]]; // Greaves Affinity <-> Chestpiece Power, neither retuned
  assert.ok(Math.abs(gradeSet(a, b).overall - gradeSet(swapped, b).overall) < 1e-9);
});

test("each piece gets a Keep, Tune, Temporary or Replace verdict", () => {
  const r = gradeSet(splendorSet(), build("bellstrike-splendor-max"));
  assert.equal(verdictOf(r, "chest").tag, "keep");
  assert.equal(verdictOf(r, "chest").gain, 0);
  assert.equal(verdictOf(r, "bracers").tag, "tune"); // a line not out yet
  assert.equal(verdictOf(r, "helmet").tag, "replace"); // surplus Affinity + Mystic, retune spent
  const greaves = verdictOf(r, "greaves");
  assert.equal(greaves.tag, "temporary");
  assert.match(greaves.notes.join(" "), /Vs\. Boss Units ×2: only Greaves \/ Bracers/);
  // a wrong line that can still be retuned: Tune, into a stat the set lacks
  const free = splendorSet();
  free.find((p) => p.slot === "disc").lines[4].turned = false;
  const v = verdictOf(gradeSet(free, build("bellstrike-splendor-max")), "disc");
  assert.equal(v.tag, "tune");
  assert.match(v.notes[0], /Retune Min Physical Attack \(line 4\) into/);
  // a weapon the build doesn't use
  const fan = gradeSet([{ slot: "weapon", weapon: "fan", tier: 100, lines: [L("maxPhys", 90)] }], build("bellstrike-splendor-max"));
  assert.equal(fan.verdicts[0].tag, "replace");
});

test("verdicts list Keep pieces first, then the biggest gain", () => {
  const r = gradeSet(splendorSet(), build("bellstrike-splendor-max"));
  const tags = r.verdicts.map((v) => v.tag);
  assert.ok(tags.lastIndexOf("keep") < tags.findIndex((t) => t !== "keep"));
  const rest = r.verdicts.filter((v) => v.tag !== "keep");
  for (let i = 1; i < rest.length; i++) assert.ok(rest[i - 1].gain >= rest[i].gain);
});

test("typical roll is the middle of the 50-100% range", () => {
  assert.equal(typicalRoll("maxPhys", 100), 68); // 45.3 to 90.6
  assert.equal(typicalRoll("crit", 100), 7.8); // 5.2% to 10.4%
  assert.equal(typicalRoll("affinity", 100), 3.9);
  assert.equal(typicalRoll("max_bellstrike", 100), 38.6); // 25.7 to 51.4
  assert.equal(typicalRoll("nope", 100), null);
});

test("a line the reader can't name stays in its place, and a learned name is used next time", () => {
  const reading = {
    item_name: "Test Greaves", slot: "Greaves", weapon_type: "", tier: 100, rarity: "gold", relayed: false,
    lines: [
      { name: "Power", value: "57.4", turned: false },
      { name: "Zorblax Damage vs Big Foes", value: "3.2%", turned: false },
      { name: "Momentum", value: "55.9", turned: false },
    ],
    attunement: null,
  };
  const { piece, problems } = toPiece(reading);
  assert.equal(piece.lines.length, 3);
  assert.deepEqual(piece.lines[1], { key: "", value: 3.2, turned: false, raw: "Zorblax Damage vs Big Foes", unknown: true });
  assert.equal(piece.lines[2].key, "momentum"); // still the 3rd line, not shifted up
  assert.match(problems.join(" "), /not recognized/);
  const learned = { [lineText("Zorblax Damage vs Big Foes")]: "boss" };
  const again = toPiece({ ...reading, lines: [{ name: "[Turn]Zorblax Damage vs Big Foes", value: "3.4%" }] }, learned);
  assert.equal(again.piece.lines[0].key, "boss");
  assert.equal(again.piece.lines[0].turned, true);
});

test("Boost Vs. Player Units is read as the PvP line, not the boss line, and has no PvE value", () => {
  assert.equal(resolveStat("Boost Vs. Player Units"), "vsPlayer");
  assert.equal(resolveStat("Combat Boost Against Boss Units"), "boss");
  const set = splendorSet();
  set[7] = { slot: "bracers", tier: 100, lines: [L("power", 55.8), L("vsPlayer", 3.8), L("affinity", 5.2), L("maxPhys", 90.6, true), L("power", 57.4)] };
  const line = pieceOf(gradeSet(set, build("bellstrike-splendor-max")), "bracers").lines.find((l) => l.key === "vsPlayer");
  assert.equal(line.seat, null);
  assert.equal(line.verdict, "wasted");
  assert.match(line.reason, /PvP/);
});

test("capped rate stats report their panel cap and the % the gear gives", () => {
  const r = gradeSet(splendorSet(), build("bellstrike-splendor-max"));
  const aff = r.budget.find((x) => x.key === "affinity");
  assert.equal(aff.cap, 40);
  assert.equal(aff.gearPct, 29.1); // 4.8 + 4.9 + 4.4 + 5 + 5.1 + 4.9
  assert.equal(r.budget.find((x) => x.key === "power").cap, null);
});

test("a retune only offers what the game allows: the path's pool, no repeat of lines 2-5", () => {
  const b = build("bellstrike-splendor-max");
  // the in-game Retuning Affix Library for these Bracers greys out Max Physical (line 4 has it) and Crit (the line itself)
  const bracers = { slot: "bracers", tier: 100, lines: [L("power", 45), L("boss", 3.7), L("crit", 9.7), L("maxPhys", 88.7), L("precision", 9.1)] };
  const lines = bracers.lines.map((l, i) => ({ ...l, index: i }));
  assert.deepEqual(retuneOptions(bracers, lines, 2, b), ["power", "momentum", "max_bellstrike", "affinity"]);
  // one path attack per piece; weapons roll Formless; other paths have Agility and Min Physical instead
  const spear = { slot: "weapon", weapon: "spear", tier: 100, lines: [L("maxPhys", 86), L("maxVoid", 50), L("crit", 9), L("power", 56), L("momentum", 57)] };
  const sl = spear.lines.map((l, i) => ({ ...l, index: i }));
  assert.ok(!retuneOptions(spear, sl, 2, b).includes("maxVoid"));
  assert.deepEqual(retuneOptions(spear, sl, 1, b), ["maxPhys", "affinity"]); // Crit, Power, Momentum are on lines 3-5
  assert.deepEqual(retuneOptions(bracers, lines, 2, build("bamboocut-kite-max")), ["power", "agility", "minPhys", "max_bamboocut"]);

  const set = splendorSet();
  set[7] = bracers;
  const v = gradeSet(set, b).verdicts.find((x) => x.piece.slot === "bracers");
  assert.ok(!/into Max Physical Attack/.test(v.notes.join(" ")), v.notes.join(" "));
});

test("a new line (Tune) is random from the slot's whole pool, never repeating lines 2-5", () => {
  const b = build("bellstrike-splendor-max");
  assert.equal(tunePool({ slot: "bracers" }).length, 22); // 8 common + 8 path attacks + Boss/Player + 4 defensive
  assert.ok(!tunePool({ slot: "weapon", weapon: "spear" }).includes("max_bellstrike")); // relay-only on weapons
  assert.ok(tunePool({ slot: "weapon", weapon: "spear" }).includes("art_spear"));
  const lines = [L("power", 45), L("crit", 9.7), L("maxPhys", 88.7)].map((l, i) => ({ ...l, index: i }));
  assert.ok(canAddLine(lines, "power")); // line 1 may repeat
  assert.ok(!canAddLine(lines, "maxPhys"));
  assert.ok(!canAddLine([...lines, { key: "boss", index: 3 }], "vsPlayer"));

  const set = splendorSet();
  set[7] = { slot: "bracers", tier: 100, lines: [L("power", 45), L("crit", 9.7), L("maxPhys", 88.7)] };
  const v = gradeSet(set, b).verdicts.find((x) => x.piece.slot === "bracers");
  const note = v.notes.find((n) => n.startsWith("Tune 2 more lines"));
  assert.ok(note && /random from 20 stats/.test(note) && /Best case \+[\d.]+%, (about|under) \+[\d.]+% on average/.test(note), note);
});

test("relay: modulating every line to 94% helps an old-tier piece, not one that already rolls above 94%", () => {
  const b = build("bellstrike-splendor-max");
  const set = splendorSet();
  // a chest with the right lines, all rolled low (about 60% of max)
  set[5] = { slot: "chest", tier: 100, lines: [L("affinity", 3.1), L("power", 34.5), L("maxPhys", 54.4), L("momentum", 34.5), L("affinity", 3.1)] };
  const r = gradeSet(set, b);
  const chest = r.verdicts.find((x) => x.piece.slot === "chest");
  assert.ok(chest.notes.some((n) => /^(Relay|After the retune, relay) and modulate every line to 94% \(raises /.test(n)), chest.notes.join(" | "));
  assert.equal(chest.tag, "tune");
  // max rolls already: relaying only lowers them
  const set2 = splendorSet();
  set2[5] = { slot: "chest", tier: 100, lines: [L("affinity", 5.2), L("power", 57.4), L("maxPhys", 90.6), L("momentum", 57.4), L("crit", 10.4)] };
  const chest2 = gradeSet(set2, b).verdicts.find((x) => x.piece.slot === "chest");
  assert.ok(chest2.notes.some((n) => /^Don't relay: 5 lines already roll above 94%/.test(n)), chest2.notes.join(" | "));
  // relayed gear gets no relay advice
  const set3 = splendorSet();
  set3[5] = { ...set3[5], relayed: true };
  assert.ok(!gradeSet(set3, b).verdicts.find((x) => x.piece.slot === "chest").notes.some((n) => /relay/i.test(n)));
});

test("the [Turn] line itself can be retuned again", () => {
  const b = build("bellstrike-splendor-max");
  const set = splendorSet();
  // Spear whose [Turn] line 4 rolled Critical Rate (this build avoids it)
  set[0] = { slot: "weapon", weapon: "spear", tier: 100,
    lines: [L("maxPhys", 86.1), L("maxVoid", 50.1), L("affinity", 4.8), L("crit", 10.4, true), L("power", 56.2)] };
  const v = gradeSet(set, b).verdicts.find((x) => x.piece.weapon === "spear");
  const notes = v.notes.join(" | ");
  assert.equal(v.tag, "tune", notes);
  assert.match(notes, /Retune again Critical Rate \(line 4\) into Max Physical Attack if you have retunes left \(this line can become: Momentum, Max Physical Attack\)/);
  assert.doesNotMatch(notes, /retune already used/);
});
