import { test } from "node:test";
import assert from "node:assert/strict";
import { BUILDS } from "../public/js/data/builds.js";
import { capOf, typicalRoll } from "../public/js/data/stats.js";
import { gradePiece, gradeSet, rollShare, pieceVerdict } from "../public/js/score.js";
import { toPiece, resolveStat } from "../public/js/parse.js";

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

test("each piece gets a Keep, Tune, Temporary or Replace verdict", () => {
  const b = build("bellstrike-splendor-max");
  const line = (key, value, turned = false) => ({ key, value, turned });
  const verdict = (piece) => pieceVerdict({ piece, ...gradePiece(piece, b) });
  const chest = { slot: "chest", tier: 100, lines: [
    line("affinity", 5), line("affinity", 5.1), line("power", 57.1), line("maxPhys", 85.3), line("momentum", 54)] };
  assert.equal(verdict(chest).tag, "keep");
  assert.equal(verdict(chest).gain, 0);

  // a wrong line that can still be retuned
  const helmTune = { slot: "helmet", tier: 100, lines: [
    line("affinity", 5), line("crit", 10), line("maxPhys", 85), line("power", 57), line("momentum", 57)] };
  assert.equal(verdict(helmTune).tag, "tune");

  // one wrong line, retune already spent elsewhere
  const helmTemp = { ...helmTune, lines: helmTune.lines.map((l, i) => (i === 3 ? { ...l, turned: true } : l)) };
  const t = verdict(helmTemp);
  assert.equal(t.tag, "temporary");
  assert.match(t.notes.join(" "), /Critical Rate.*retune already used/);

  // two wrong lines that can't be retuned
  const greaves = { slot: "greaves", tier: 100, lines: [
    line("power", 46.2), line("momentum", 55.9), line("power", 57.4, true), line("affinity", 4.9), line("max_bellstrike", 47.4)] };
  assert.equal(verdict(greaves).tag, "replace");

  // a weapon the build doesn't use
  assert.equal(verdict({ slot: "weapon", weapon: "fan", tier: 100, lines: [line("maxPhys", 90)] }).tag, "replace");
});

test("verdicts list Keep pieces first, then the biggest gain", () => {
  const b = build("bellstrike-splendor-max");
  const keep = { slot: "chest", tier: 100, lines: [
    { key: "affinity", value: 5 }, { key: "affinity", value: 5.1 }, { key: "power", value: 57.1 },
    { key: "maxPhys", value: 85.3 }, { key: "momentum", value: 54 }] };
  const small = { slot: "helmet", tier: 100, lines: keep.lines.slice(0, 4) };
  const big = { slot: "greaves", tier: 100, lines: [{ key: "power", value: 57 }] };
  const r = gradeSet([big, small, keep], b);
  assert.deepEqual(r.verdicts.map((v) => v.piece.slot), ["chest", "greaves", "helmet"]);
  assert.ok(r.verdicts[1].gain > r.verdicts[2].gain);
});

test("typical roll is the middle of the 50-100% range", () => {
  assert.equal(typicalRoll("maxPhys", 100), 68); // 45.3 to 90.6
  assert.equal(typicalRoll("crit", 100), 7.8); // 5.2% to 10.4%
  assert.equal(typicalRoll("affinity", 100), 3.9);
  assert.equal(typicalRoll("max_bellstrike", 100), 38.6); // 25.7 to 51.4
  assert.equal(typicalRoll("nope", 100), null);
});
