// Stat lines of Where Winds Meet gear (global English client) and their maximum roll per gear tier.
//
// Max rolls: datamined values published in the open-source simulator greydust/where-builds-meet
// (data/stat.json, checked 2026-12-13) and cross-checked against real relayed pieces
// (a relayed line is 94% of its tier's maximum). Percent stats are stored in percent units.

// Column order of each CAPS row.
const COLS = ["attribute", "phys", "element", "precision", "crit", "affinity", "art", "allMartial", "boss",
  "mystic", "maxHp", "physDef", "physPen", "formlessPen", "armorAtt"];

const CAP_ROWS = {
  91: [40.4, 63.8, 36.2, 6.6, 7.4, 4.4, 5.2, 2.6, 2.6, 8.0, null, null, 9, 10.8, 5.0],
  96: [49.4, 77.8, 44.2, 8.0, 9.0, 4.4, 6.2, 3.2, 3.2, 9.8, 2960, 39, 11, 13, 6.0],
  100: [57.4, 90.6, 51.4, 9.4, 10.4, 5.2, 7.4, 3.6, 3.8, 11.4, 3444, 45.4, 12.8, 15.2, 7.0],
  105: [66.8, 105.6, 59.8, 10.8, 12.2, 6.0, 8.6, 4.2, 4.4, 13.4, 4010, 52.8, 14.6, 17.4, 8.0],
  110: [76.8, 121.4, 68.8, 12.4, 14.0, 7.0, 9.8, 4.9, 5.1, 15.4, 4610, 60.6, 16.8, 20.0, 9.2],
  115: [88.4, 139.6, 79.2, 14.4, 16.2, 8.1, 11.3, 5.6, 5.9, 17.7, 5302, 69.8, 19.4, 23, 10.6],
};

export const TIERS = Object.keys(CAP_ROWS).map(Number);
export const DEFAULT_TIER = 100;
/** A relayed line is capped at this share of the tier maximum. */
export const RELAY_SHARE = 0.94;

export const PATHS = ["bellstrike", "stonesplit", "silkbind", "bamboocut"];
const PATH_LABEL = { bellstrike: "Bellstrike", stonesplit: "Stonesplit", silkbind: "Silkbind", bamboocut: "Bamboocut" };

// Weapon types as the tooltip names them ("Weapon - Mo Blade").
export const WEAPONS = {
  sword: { label: "Sword", art: "Sword DMG Boost", aliases: ["sword"] },
  spear: { label: "Spear", art: "Spear DMG Boost", aliases: ["spear"] },
  moBlade: { label: "Mo Blade", art: "Mo Blade DMG Boost", aliases: ["mo blade", "moblade"] },
  hengBlade: { label: "Heng Blade", art: "Heng Blade DMG Boost", aliases: ["heng blade", "tang blade"] },
  umbrella: { label: "Umbrella", art: "Umbrella DMG Boost", aliases: ["umbrella"] },
  fan: { label: "Fan", art: "Fan DMG Boost", aliases: ["fan"] },
  ropeDart: { label: "Rope Dart", art: "Rope Dart DMG Boost", aliases: ["rope dart", "ropedart"] },
  gauntlets: { label: "Gauntlets", art: "Gauntlets DMG Boost", aliases: ["gauntlets", "gauntlet", "fist", "fists"] },
  dualBlades: { label: "Dual Blades", art: "Dual Blades DMG Boost", aliases: ["dual blades", "twinblades", "twinblade", "twin blades"] },
  drum: { label: "Ribbon & Drum", art: "Ribbon & Drum DMG Boost", aliases: ["drum", "ribbon & drum", "ribbon and drum", "waist drum"] },
};

export const SLOTS = {
  weapon: "Weapon", disc: "Disc", pendant: "Pendant", helmet: "Helmet", chest: "Chestpiece", greaves: "Greaves", bracers: "Bracers",
};

// key -> { label, col (cap column), pct (shown with %), aliases (normalized tooltip text) }
const S = {};
function def(key, label, col, pct, aliases = []) {
  S[key] = { key, label, col, pct, aliases: [label, ...aliases].map(norm) };
}
def("maxPhys", "Max Physical Attack", "phys", false);
def("minPhys", "Min Physical Attack", "phys", false);
def("power", "Power", "attribute", false);
def("agility", "Agility", "attribute", false);
def("momentum", "Momentum", "attribute", false);
def("body", "Body", "attribute", false);
def("defense", "Defense", "attribute", false);
def("precision", "Precision Rate", "precision", true);
def("crit", "Critical Rate", "crit", true);
def("affinity", "Affinity Rate", "affinity", true);
def("maxVoid", "Max Formless Attack", "element", false, ["Max Void Attack"]);
def("minVoid", "Min Formless Attack", "element", false, ["Min Void Attack"]);
for (const p of PATHS) {
  def(`max_${p}`, `Max ${PATH_LABEL[p]} Attack`, "element", false);
  def(`min_${p}`, `Min ${PATH_LABEL[p]} Attack`, "element", false);
}
for (const [w, info] of Object.entries(WEAPONS)) {
  const extra = info.aliases.flatMap((a) => [`Art of ${a} DMG Boost`, `Art of ${a} Boost`, `${a} Martial Art DMG Boost`, `${a} DMG Boost`]);
  def(`art_${w}`, info.art, "art", true, extra);
}
def("allMartial", "All Martial Arts DMG Boost", "allMartial", true, ["All Martial Arts Boost", "All Martial Art DMG Boost"]);
def("mystic", "All Mystic Skill DMG Boost", "mystic", true,
  ["Single-Target Mystic Skill DMG Boost", "Area Mystic Skill DMG Boost", "Mystic Skill DMG Boost"]);
def("boss", "DMG Boost Vs. Boss Units", "boss", true,
  ["DMG Boost vs Boss Units", "Combat Boost Against Boss Units", "vs Boss DMG", "Boss DMG Boost",
    "DMG Bonus vs Boss Units", "Boss DMG Bonus", "DMG Boost Against Boss Units", "DMG Boost Against Bosses"]);
// PvP: a separate stat from the boss line (its own gear ID in the datamined tables), no value in PvE
def("vsPlayer", "Boost Vs. Player Units", "boss", true,
  ["DMG Boost Vs. Player Units", "Combat Boost Against Player Units", "DMG Boost vs Player Units"]);
def("maxHp", "Max HP", "maxHp", false);
def("physDef", "Physical Defense", "physDef", false);
// 6th line (attunement)
def("physPen", "Physical Penetration", "physPen", false);
def("formlessPen", "Formless Penetration", "formlessPen", false, ["Void Penetration"]);
def("physRes", "Physical Resistance", "physPen", false);

export const STATS = S;
export const ATTUNE_KEYS = ["physPen", "formlessPen", "physRes"];

/** Lowercase, keep letters and digits only. */
export function norm(s) {
  return String(s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
}

/** Maximum roll of a stat at a tier (null when unknown). Armor attunement lines use `armorAtt`. */
export function capOf(key, tier) {
  const row = CAP_ROWS[tier] || CAP_ROWS[DEFAULT_TIER];
  const col = key === "armorAtt" ? "armorAtt" : S[key]?.col;
  if (!col) return null;
  return row[COLS.indexOf(col)];
}

// Lowest roll as a share of the max: every retune pool in greydust/where-builds-meet (data/retuning.json,
// Tiers 91-105, checked 2026-12-13) rolls from exactly 50% to 100% of the max. Precision and the special lines
// (Art of <weapon>, All Martial Arts, Vs. Boss, Mystic) are not in those pools and are assumed to follow the same rule.
export const MIN_SHARE = 0.5;

/** Typical roll of a stat at a tier: the middle of its range (75% of max), one decimal. Null when the max is unknown. */
export function typicalRoll(key, tier) {
  const cap = capOf(key, tier);
  if (!cap) return null;
  return Math.round(cap * (1 + MIN_SHARE) / 2 * 10 + 1e-9) / 10; // 1e-9: 67.95 rounds up, not down
}

// Caps on the character panel (all sources added up, not one line), in percent: anything above is wasted.
// From the damage model of greydust/where-builds-meet (src/calculations/effectiveStats.ts, checked 2026-12-21):
// effective Precision is clamped to 100%, Critical Rate to 80%, Affinity Rate to 40%.
export const PANEL_CAPS = { precision: 100, crit: 80, affinity: 40 };

export function pathLabel(p) {
  return PATH_LABEL[p];
}
