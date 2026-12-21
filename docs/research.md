# Where Winds Meet gear: research behind the rating

Researched 2026-12-13, global client patch 2.4 (Hutuo region; Bellstrike Bolt added 2026-11-26).
Numbers shift with balance patches: re-check the sources below after each one.

## 1. How a gear piece works

| | |
|---|---|
| Slots | 8: two weapons, Disc, Pendant (the "left four", offensive set) and Helmet, Chestpiece, Greaves, Bracers (the "right four", defensive set) |
| Lines | A fixed base stat (not graded), then up to **5 stat lines** (Gold: 5, Purple: 4, Blue: 3), then the **6th line** (attunement, diamond bullet) |
| Line 1 | The initial line. It can never be retuned |
| Retune | One line per piece can be retuned; it shows a **[Turn]** prefix. After that, only that line can be retuned again (Retuning Correction, 7-day cooldown) |
| Relayed gear | Converted to a newer tier. Every line is capped at **94%** of the tier max. It **cannot be tuned or retuned**; Modulating raises one line toward its cap |
| 6th line | Rerolled separately (Attuning / Re-attuning / Attuning Swap). Weapons, Disc, Pendant: **Physical Penetration** for every build (Formless Penetration is a stopgap). Armor: the build's signature skill boost |
| Special lines | Only on some slots and never from a retune ("god rolls"): *Art of &lt;weapon&gt; DMG Boost* (that weapon only), *All Martial Arts DMG Boost* (Disc, Pendant), *All Mystic Skill DMG Boost* (Helmet, Chestpiece), *DMG Boost Vs. Boss Units* (Greaves, Bracers) |
| Never useful in PvE | Body, Defense, Max HP, Physical Defense |

## 2. Maximum roll per line

The site scores each line as its value divided by the maximum at the piece's tier
(`public/js/data/stats.js`). Datamined by the open-source simulator
[greydust/where-builds-meet](https://github.com/greydust/where-builds-meet) (`data/stat.json`), and confirmed
on a real relayed Tier 100 helm: Critical Rate 9.7 = 94% of 10.4, Max Physical Attack 85.2 = 94% of 90.6.

| Line | T96 | T100 | T105 | T110 | T115 |
|---|---|---|---|---|---|
| Power / Agility / Momentum | 49.4 | 57.4 | 66.8 | 76.8 | 88.4 |
| Min / Max Physical Attack | 77.8 | 90.6 | 105.6 | 121.4 | 139.6 |
| Path or Formless attack | 44.2 | 51.4 | 59.8 | 68.8 | 79.2 |
| Precision Rate % | 8.0 | 9.4 | 10.8 | 12.4 | 14.4 |
| Critical Rate % | 9.0 | 10.4 | 12.2 | 14.0 | 16.2 |
| Affinity Rate % | 4.4 | 5.2 | 6.0 | 7.0 | 8.1 |
| Art of &lt;weapon&gt; % | 6.2 | 7.4 | 8.6 | 9.8 | 11.3 |
| All Martial Arts % | 3.2 | 3.6 | 4.2 | 4.9 | 5.6 |
| Vs. Boss % | 3.2 | 3.8 | 4.4 | 5.1 | 5.9 |
| All Mystic Skill % | 9.8 | 11.4 | 13.4 | 15.4 | 17.7 |
| Physical Penetration (6th) | 11 | 12.8 | 14.6 | 16.8 | 19.4 |
| Armor skill boost % (6th) | 6.0 | 7.0 | 8.0 | 9.2 | 10.6 |

Chinese-server "105級" is not global "Tier 105": the site keys everything on the English "Tier NN" text.

## 3. What a build wants

Every build is a plan for the 40 lines (8 pieces × 5). Two families:

- **Max Build**: 12 Max Physical Attack + Power, then the build's rates. Agility, Min attack and path attack are wasted or weak.
- **Min Build**: 12 Min Physical Attack + 8 Agility + path/Formless attack. Power and Momentum are wasted.
- **Affinity paths** (Bellstrike Splendor, Umbra, Bolt): Power, Momentum, Affinity; Crit, Precision, Agility and all Min lines are wasted. Affinity caps around 40% on the panel.
- **Crit paths** (everything else): Crit and Precision; Affinity is wasted. Precision is wasted above 100% on the panel; Crit targets are about 70–80%.
- God rolls (special lines) are the top lines everywhere: the weapon's Art line, 2 All Martial Arts, 2 Vs. Boss (and Mystic for some builds).

The full per-build, per-piece tables are in `public/js/data/builds.js` (24 builds: Min and Max variants of 13 paths).
They follow the Where Gears Meet build guides ("Relayed BIS (94%)"), which agree with the Chinese and English guides
below on every point checked; where those guides differ (Kite's set, Dust's set, Jade's Precision) the site follows
Where Gears Meet because it states one line plan per build.

| Build | Weapons | Set | Line plan (besides god rolls) | 6th line, armor |
|---|---|---|---|---|
| Bamboocut Kite Max | Heavenwill Gauntlets + Skygrasp Rope Dart | Etherwrath | 12 Max, 9 Power, 3 Agility, 8 Crit, 3 Precision | Heavenwill Gauntlets - Charged Skill DMG Boost |
| Bamboocut Dust Max | Everspring Umbrella + Unfettered Rope Dart | Starweave | 12 Max, 10 Power, 3 Agility, 8 Crit, 2 Precision | Everspring Umbrella - Martial Art Skill DMG Boost |
| Bamboocut Draught Max | Skystrike Gauntlets + Riven Twinblades | Tiltrim | 12 Max, 8 Power, 8 Crit, 3 Agility, 3 Precision | Driftcleave - Deepdaze Skill DMG Boost |
| Bamboocut Wind Max | Infernal Twinblades + Mortal Rope Dart | Swallowcall | 12 Max, 10 Power, 6 Crit, 2 Precision, 3 Agility, 1 Min | Mortal Rope Dart - Rodent DMG Boost |
| Stonesplit Strength Max | Phalanxbane Blade + Snowparting Blade | Cleftpeak | 12 Max, 10 Power, 6 Crit, 2 Precision, 3 Agility, 2 Min | Phalanxbane Blade - Charged Skill DMG Boost |
| Stonesplit Might Max | Thundercry Blade + Stormbreaker Spear | Rainwhisper | 12 Max, 10 Power, 5 Momentum, 5 Crit, 1 Agility, 2 Precision | Thundercry Blade Charged Skill DMG Boost |
| Bellstrike Splendor Max | Nameless Sword + Nameless Spear | Jadeware | 12 Max, 10 Power, 8 Momentum, 5 Affinity | Nameless Sword Charged Skill DMG Boost |
| Bellstrike Umbra Max | Strategic Sword + Heavenquaker Spear | Hawkwing | 12 Max, 10 Power, 8 Momentum, 4 Affinity, 1 Mystic | Strategic Sword - Bleeding DMG Boost |
| Bellstrike Bolt Max | Trialedge Spear + Peakwane Spear | Hawkwing | 12 Max, 10 Power, 8 Momentum, 4 Affinity, 1 Max Bellstrike | Edge & Wane - Light/Heavy Attack Varied Combo DMG Boost |
| Silkbind Jade Max | Vernal Umbrella + Inkwell Fan | Mistwillow | 12 Max, 8–10 Power, 7 Crit, 2–3 Agility, 1 Precision | Vernal Umbrella - Frequent Projectile DMG Boost |
| Silkbind Wings Max | Willowbend Fan + Museflow Waist Drum | Cloudshear | 12 Max, 9 Power, 8 Crit, 3 Precision, 3 Agility | Museflow Waist Drum - Special Skill DMG Boost |
| Silkbind Deluge (healer) | Panacea Fan + Soulshade Umbrella | Ivorybloom | 12 Max, 1 Art of Fan, ~80% Crit, rest Power/Agility/Momentum | Panacea Fan Special Skill Healing Boost |

### Panel caps

Rate stats are capped on the character panel (every source added up: gear, inner ways, set bonuses, base stats),
per the damage model of greydust/where-builds-meet (`src/calculations/effectiveStats.ts`, checked 2026-12-21):
**Precision 100%**, **Critical Rate 80%**, **Affinity Rate 40%**. The site only sees the gear lines, so it shows
the cap and the % the gear gives (stats table, build box, line tooltips); it can't tell whether your panel is over it.

## 4. How the site rates gear

1. **Whole-set fit**: the build's 40-line plan (how many lines of each stat) is filled by the lines of all 8 pieces
   at once, whichever piece carries them: 2 Power on the Greaves and 2 Affinity on the Bracers count the same as the
   other way round. Each line takes one seat of the plan; the assignment with the highest total roll wins
   (a max-weight matching, `assignSeats` in `public/js/score.js`). A line of the stat itself always takes a seat before
   a fallback line ("or …" in the guide, worth 85%). A line left without a seat is wrong: a stat the build doesn't use,
   or one the set already has enough of (when a stat is over, the line left out is one that can still be retuned, else the lowest roll).
2. **Piece %**: the roll shares (value ÷ tier max) of the piece's seated lines ÷ 5. **Graduation %**: the average of all
   8 pieces (missing pieces count 0). A perfect relayed set is 94% (gold mark).
3. **Verdict per piece**: *Tune* when a wrong line can still be retuned (not relayed, not line 1, no other [Turn] line),
   a line is not out yet, or a relayed low roll can be modulated; *Temporary* for one wrong line no retune can fix, or when
   the set misses a special line (Vs. Boss, All Martial Arts, Mystic: drop only, a few slots) and this is the weakest piece
   that can carry it; *Replace* for two or more such lines; *Keep* otherwise. A low roll is under 75% of max (the typical
   roll: rolls range from 50% to 100%). Every gain is a fresh fit of the whole set with the fix applied; for Temporary and
   Replace it is the best copy of the piece (5 max-roll lines in the seats the set still has open).
4. **Stats table**: raw line counts of each stat against the plan, so a surplus shows as "over".

It is a line score, not a damage simulation: it does not know that one Crit line may be worth more than one Power line
for a given build. Where Gears Meet runs a damage model for that; a later version of this site could weight lines per build.

## 5. Sources

- Where Gears Meet, build guides and grader: https://wheregearsmeet.com/builds/ , https://wheregearsmeet.com/grade/ (read 2026-12-13)
- greydust/where-builds-meet (GPL-3.0), datamined tier tables and English tooltip layout: https://github.com/greydust/where-builds-meet
- Official 2026-04-28 update (Attuning Swap, Retuning Correction): https://www.wherewindsmeetgame.com/news/official/430update.html
- wherewindsmeetgame.org tier lists and build pages (2.3/2.4): https://www.wherewindsmeetgame.org/builds
- 17173 path guides (2025-10 to 2026-03), Gamersky (2025-12 to 2026-01), 16yanyun (2026-01 to 2026-05), OSLink TW (2026-03 to 2026-09), EOG (2025-05, 2026-06)

## 6. Open points

- **Using Where Gears Meet's build tables in a public site**: they are that author's curated work. Ask the author
  (xKale on Discord) before launch, or rebuild the tables from the Chinese and English guides.
- **Exact English tooltip wording** of the All Martial Arts, Vs. Boss and Mystic lines is unconfirmed; the parser accepts several spellings.
- **Armor 6th-line maximum** varies by skill; the site uses one cap per tier, so armor 6th-line rolls are shown but not scored.
- **Tier 91 Affinity max** (4.4) is probably a data error; nobody plays Tier 91 gear at endgame.
