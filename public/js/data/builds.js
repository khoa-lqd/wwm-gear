// Best-in-slot targets per build, for the global client (patch 2.4, December 2026).
//
// Sources: the per-build guides of Where Gears Meet (wheregearsmeet.com/builds, "Relayed BIS (94%)", read 2026-12-13),
// cross-checked against Chinese and English build guides (17173, Gamersky, 16yanyun, OSLink, EOG,
// wherewindsmeetgame.org); see docs/research.md. Re-check after every balance patch.
//
// pieces[].lines: five cells per piece, the first is the recommended initial line.
//   Each cell is [preferred stats, acceptable fallbacks]. Special keys:
//   art = the piece's own "Art of <weapon> DMG Boost"; minOtherPath = Min attack of a path other than the build's.
// budget: how many of the 40 lines (8 pieces x 5) the build wants of each stat.
//   attr = the build's own path attack or Formless attack (Max or Min), or Min attack of another path;
//   pam = Power, Agility or Momentum; flex = any line not in `avoid`.
// avoid: stats the guide says to avoid. attr = path/Formless attack; minAttr = Min path attack of any path.
export const BUILDS = [
 {
  "id": "bamboocut-draught-max",
  "name": "Bamboocut Draught",
  "variant": "Max",
  "path": "bamboocut",
  "role": "DPS",
  "weapons": "Skystrike Gauntlets + Riven Twinblades",
  "set": "Tiltrim (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Eonpour, Skyspeak, Morale Chant, 4th Inner Way, Mistwing, or, Breaking Point, *",
  "stats": "12 Max + 8 Power + 8 crit + 3 Agility + 3 Precision",
  "godRolls": "1 Art of Dual Blades + 1 Art of Gauntlets + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Affinity, Momentum, Attribute Attack: usable, but not recommended on Max Build",
  "avoid": [
   "affinity",
   "momentum",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 8,
   "crit": 8,
   "agility": 3,
   "precision": 3,
   "art": 2,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Driftcleave - Deepdaze Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "dualBlades",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "gauntlets",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "bamboocut-draught-min",
  "name": "Bamboocut Draught",
  "variant": "Min",
  "path": "bamboocut",
  "role": "DPS",
  "weapons": "Skystrike Gauntlets + Riven Twinblades",
  "set": "Tiltrim (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Eonpour, Skyspeak, Morale Chant, 4th Inner Way, Mistwing, or, Envigorated Warrior, or, Breaking Point, *",
  "stats": "12 Min + 8 Agility + 6 crit + 3 Precision + 5 Max Bamboocut Attack/Formless Attack",
  "godRolls": "1 Art of Dual Blades + 1 Art of Gauntlets + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Crit and 2 Prec per piece (initial line included)",
  "priority": "Max Bamboocut/Formless ≥ Min Other Path > Min Bamboocut/Formless > Max Other Path",
  "avoidText": "Affinity, Power, Momentum",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 6,
   "precision": 3,
   "attr": 5,
   "art": 2,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Driftcleave - Deepdaze Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "dualBlades",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "gauntlets",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "bamboocut-dust-max",
  "name": "Bamboocut Dust",
  "variant": "Max",
  "path": "bamboocut",
  "role": "DPS",
  "weapons": "Everspring Umbrella + Unfettered Rope Dart",
  "set": "Starweave (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Phantom Rally, Towline Sweep, Morale Chant, 4th Inner Way, Anthem of Tang, or, Bitter Seasons",
  "stats": "12 Max + 10 Power + 3 Agility + 8 crit + 2 Precision",
  "godRolls": "1 Art of Umbrella + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Affinity, Momentum, More than 3 Agility, Attribute Attack: usable, but not recommended on Max Build",
  "avoid": [
   "affinity",
   "momentum",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "agility": 3,
   "crit": 8,
   "precision": 2,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Everspring Umbrella - Martial Art Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "ropeDart",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "bamboocut-dust-min",
  "name": "Bamboocut Dust",
  "variant": "Min",
  "path": "bamboocut",
  "role": "DPS",
  "weapons": "Everspring Umbrella + Unfettered Rope Dart",
  "set": "Starweave (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Phantom Rally, Towline Sweep, Morale Chant, 4th Inner Way, Anthem of Tang, or, Bitter Seasons, or, Envigorated Warrior, *",
  "stats": "12 Min + 8 Agility + 6 crit + 2 Precision + 7 Bamboocut Attack/Formless Attack",
  "godRolls": "1 Art of Umbrella + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Crit and 2 Prec per piece (initial line included)",
  "priority": "Max Bamboocut/Formless ≥ Min Other Path > Min Bamboocut/Formless > Max Other Path",
  "avoidText": "Affinity, Power, Momentum",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 6,
   "precision": 2,
   "attr": 7,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Everspring Umbrella - Martial Art Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "ropeDart",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "maxVoid"
      ],
      [
       "minVoid"
      ]
     ],
     [
      [
       "precision",
       "crit"
      ],
      []
     ]
    ]
   },
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "bamboocut-kite-max",
  "name": "Bamboocut Kite",
  "variant": "Max",
  "path": "bamboocut",
  "role": "DPS",
  "weapons": "Heavenwill Gauntlets + Skygrasp Rope Dart",
  "set": "Etherwrath (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Sky Gripped, Soaring High, Morale Chant, 4th Inner Way, Empirical Edge, or, Breaking Point, *",
  "stats": "12 Max + 9 Power + 3 Agility + 8 crit + 3 Precision",
  "godRolls": "1 Art of Gauntlets + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Affinity, Attribute Attack: usable, but not recommended on Max Build",
  "avoid": [
   "affinity",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 9,
   "agility": 3,
   "crit": 8,
   "precision": 3,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Heavenwill Gauntlets - Charged Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "ropeDart",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "gauntlets",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ],
     [
      [
       "power",
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "bamboocut-kite-min",
  "name": "Bamboocut Kite",
  "variant": "Min",
  "path": "bamboocut",
  "role": "DPS",
  "weapons": "Heavenwill Gauntlets + Skygrasp Rope Dart",
  "set": "Etherwrath (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Sky Gripped, Soaring High, Morale Chant, 4th Inner Way, Empirical Edge, or, Breaking Point, *, or, Envigorated Warrior",
  "stats": "12 Min + 8 Agility + 6 crit + 3 Precision + 6 Bamboocut Attack/Formless Attack",
  "godRolls": "1 Art of Gauntlets + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Crit and 2 Prec per piece (initial line included)",
  "priority": "Max Bamboocut/Formless ≥ Min Other Path > Min Bamboocut/Formless > Max Other Path",
  "avoidText": "Affinity, Power, Momentum",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 6,
   "precision": 3,
   "attr": 6,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Heavenwill Gauntlets - Charged Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "ropeDart",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "maxVoid"
      ],
      [
       "minVoid"
      ]
     ],
     [
      [
       "precision",
       "crit"
      ],
      []
     ]
    ]
   },
   {
    "slot": "gauntlets",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "bamboocut-wind-max",
  "name": "Bamboocut Wind",
  "variant": "Max",
  "path": "bamboocut",
  "role": "DPS",
  "weapons": "Infernal Twinblades + Mortal Rope Dart",
  "set": "Swallowcall (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Echoes of Oblivion, Vendetta, Morale Chant, Breaking Point",
  "stats": "12 Max + 10 Power + 6 crit + 2 Precision + 3 Agility + 1 Min",
  "godRolls": "1 Art of Dual Blades + 1 Art of Rope Dart + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Affinity, Momentum, More than 3 Agility, Attribute Attack: usable, but not recommended on Max Build",
  "avoid": [
   "affinity",
   "momentum",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "crit": 6,
   "precision": 2,
   "agility": 3,
   "minPhys": 1,
   "art": 2,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Mortal Rope Dart - Rodent DMG Boost"
  ],
  "pieces": [
   {
    "slot": "ropeDart",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid",
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "dualBlades",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid",
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_bamboocut",
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_bamboocut",
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut",
       "minPhys"
      ]
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut",
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut",
       "minPhys"
      ]
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut",
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut",
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "precision",
       "agility",
       "crit"
      ],
      [
       "max_bamboocut",
       "minPhys"
      ]
     ]
    ]
   }
  ],
  "flexibleExtra": "minPhys"
 },
 {
  "id": "bamboocut-wind-min",
  "name": "Bamboocut Wind",
  "variant": "Min",
  "path": "bamboocut",
  "role": "DPS",
  "weapons": "Infernal Twinblades + Mortal Rope Dart",
  "set": "Swallowcall (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Echoes of Oblivion, Vendetta, Morale Chant, Breaking Point",
  "stats": "12 Min + 8 Agility + 4 crit + 2 Precision + 8 Bamboocut Attack/Formless Attack",
  "godRolls": "1 Art of Dual Blades + 1 Art of Rope Dart + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Crit and 2 Prec per piece (initial line included)",
  "priority": "Max Bamboocut/Formless > Min Bamboocut/Formless > Min Other Path > Max Other Path",
  "avoidText": "Affinity, Power, Momentum",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 4,
   "precision": 2,
   "attr": 8,
   "art": 2,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Mortal Rope Dart - Rodent DMG Boost"
  ],
  "pieces": [
   {
    "slot": "ropeDart",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "dualBlades",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_bamboocut",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_bamboocut"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "bellstrike-bolt-max",
  "name": "Bellstrike Bolt",
  "variant": "Max",
  "path": "bellstrike",
  "role": "DPS",
  "weapons": "Trialedge Spear + Peakwane Spear",
  "set": "Hawkwing (4-piece), ~2% ahead · Frostgleam (4-piece)",
  "bow": "Affinity Bow",
  "innerWays": "Sacred Sunderpoint, Fuliang Nocturne, Moonlit Expanse, 4th Inner Way, Lucid Judicature, Recommended, or, Insightful Strike",
  "stats": "12 Max + 10 Power + 8 Momentum + 4 Affinity + 1 Max Bellstrike",
  "godRolls": "1 Art of Spear (on either spear) + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 1 Max Bellstrike per piece (initial line included)",
  "priority": "",
  "avoidText": "Crit, Precision, Agility, Min Physical Attack, Min Formless Attack, Min Bellstrike Attack, Min Stonesplit / Silkbind / Bamboocut Attack",
  "avoid": [
   "crit",
   "precision",
   "agility",
   "minPhys",
   "minVoid",
   "minAttr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "momentum": 8,
   "affinity": 4,
   "max_bellstrike": 1,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Edge & Wane - Light/Heavy Attack Varied Combo DMG Boost"
  ],
  "pieces": [
   {
    "slot": "spear",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "spear",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "affinity"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "affinity"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity",
       "max_bellstrike"
      ],
      []
     ]
    ]
   }
  ]
 },
 {
  "id": "bellstrike-splendor-max",
  "name": "Bellstrike Splendor",
  "variant": "Max",
  "path": "bellstrike",
  "role": "DPS",
  "weapons": "Nameless Sword + Nameless Spear",
  "set": "Jadeware (4-piece)",
  "bow": "Affinity Bow",
  "innerWays": "Battle Anthem, Moonlit Expanse, Mountain's Might, Sword Morph",
  "stats": "12 Max + 10 Power + 8 Momentum + 5 Affinity",
  "godRolls": "1 Art of Sword + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Crit, Precision, Min Physical Attack, Agility, Min Bellstrike Attack, Min Stonesplit / Silkbind / Bamboocut Attack, Min Formless Attack",
  "avoid": [
   "crit",
   "precision",
   "agility",
   "minPhys",
   "minVoid",
   "minAttr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "momentum": 8,
   "affinity": 5,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Nameless Sword Charged Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "spear",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "sword",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "affinity"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "affinity"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "bellstrike-umbra-max",
  "name": "Bellstrike Umbra",
  "variant": "Max",
  "path": "bellstrike",
  "role": "DPS",
  "weapons": "Strategic Sword + Heavenquaker Spear",
  "set": "Hawkwing (4-piece)",
  "bow": "Affinity Bow",
  "innerWays": "Sword Horizon, Insightful Strike, Wolfchaser's Art, Moonlit Expanse",
  "stats": "12 Max + 10 Power + 8 Momentum + 4 Affinity + 1 Mystic Skill DMG Boost",
  "godRolls": "1 Art of Sword + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Crit, Precision, Min Physical Attack, Agility, Min Bellstrike Attack, Min Stonesplit / Silkbind / Bamboocut Attack, Min Formless Attack",
  "avoid": [
   "crit",
   "precision",
   "agility",
   "minPhys",
   "minVoid",
   "minAttr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "momentum": 8,
   "affinity": 4,
   "mystic": 1,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Strategic Sword - Bleeding DMG Boost"
  ],
  "pieces": [
   {
    "slot": "spear",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "sword",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "affinity"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity",
       "mystic",
       "max_bellstrike"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity",
       "mystic",
       "max_bellstrike"
      ],
      []
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "affinity"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity",
       "mystic",
       "max_bellstrike"
      ],
      []
     ],
     [
      [
       "momentum",
       "affinity",
       "mystic",
       "max_bellstrike"
      ],
      []
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ],
     [
      [
       "power",
       "momentum",
       "affinity"
      ],
      [
       "max_bellstrike"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-deluge-max",
  "name": "Silkbind Deluge",
  "variant": "Max",
  "path": "silkbind",
  "role": "Healer / DPS",
  "weapons": "Panacea Fan + Soulshade Umbrella",
  "set": "Ivorybloom (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Royal Remedy, Fury Harvest, Morale Chant, 4th Inner Way, Seasonal Edge, or, Volutefit",
  "stats": "12 Max + 10 Power + 5/6 crit + 3 Precision + 6 flexible*",
  "godRolls": "2 Mystic Skill DMG Boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "",
  "avoid": [
   "affinity"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "crit": 5,
   "precision": 3,
   "agility": 4,
   "momentum": 2,
   "mystic": 2,
   "boss": 2
  },
  "attune": [],
  "pieces": [
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "agility",
       "minPhys",
       "momentum",
       "crit",
       "precision"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "agility",
       "minPhys",
       "momentum",
       "crit",
       "precision"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "fan",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility",
       "momentum",
       "minPhys"
      ],
      [
       "art",
       "maxVoid"
      ]
     ],
     [
      [
       "precision",
       "crit",
       "agility",
       "momentum",
       "minPhys"
      ],
      [
       "art",
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "agility",
       "crit",
       "precision",
       "momentum",
       "minPhys"
      ],
      [
       "max_silkbind"
      ]
     ],
     [
      [
       "agility",
       "crit",
       "precision",
       "momentum",
       "minPhys"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "agility",
       "crit",
       "precision",
       "momentum",
       "minPhys"
      ],
      [
       "max_silkbind"
      ]
     ],
     [
      [
       "agility",
       "crit",
       "precision",
       "momentum",
       "minPhys"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility",
       "momentum"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility",
       "momentum"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility",
       "momentum"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility",
       "momentum"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-deluge-min",
  "name": "Silkbind Deluge",
  "variant": "Min",
  "path": "silkbind",
  "role": "Healer / DPS",
  "weapons": "Panacea Fan + Soulshade Umbrella",
  "set": "Ivorybloom or Etherwrath (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Royal Remedy, Fury Harvest, Morale Chant, 4th Inner Way, Envigorated Warrior, or, Volutefit, or, Seasonal Edge",
  "stats": "12 Min + 8 Agility + 4 crit + 3 Precision + 6 Silkbind Attack + 2 Max Formless + 1 Min Formless (or 6 Silkbind Attack + 2 Max Formless + 1 Art of Fan)",
  "godRolls": "2 Mystic Skill DMG Boost + 2 Dmg vs boss",
  "armorRule": "",
  "priority": "Max Silkbind/Formless ≥ Min Other Path > Min Silkbind/Formless > Max Other Path",
  "avoidText": "",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 4,
   "precision": 3,
   "attr": 9,
   "mystic": 2,
   "boss": 2
  },
  "attune": [],
  "pieces": [
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "fan",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid",
       "art"
      ]
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid",
       "art"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-deluge-pure-healer",
  "name": "Silkbind Deluge",
  "variant": "Pure Healer",
  "path": "silkbind",
  "role": "Healer",
  "weapons": "Panacea Fan + Soulshade Umbrella",
  "set": "Ivorybloom (4-piece)",
  "bow": "Critical Bow",
  "innerWays": "Royal Remedy, Mending Loom, Restoring Blossom, Morale Chant",
  "stats": "12 Max + 1 Art of Fan, 80% Crit (in brackets)",
  "godRolls": "2 Mystic Skill DMG Boost + 2 Dmg vs boss (team DPS)",
  "armorRule": "",
  "priority": "",
  "avoidText": "",
  "avoid": [
   "affinity",
   "precision"
  ],
  "budget": {
   "maxPhys": 12,
   "art": 1,
   "crit": 8,
   "pam": 15,
   "mystic": 2,
   "boss": 2
  },
  "attune": [
   "Panacea Fan Special Skill Healing Boost"
  ],
  "pieces": [
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "crit"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   },
   {
    "slot": "fan",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "crit"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "crit"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power",
       "crit"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "crit"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power",
       "crit"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "crit"
      ],
      []
     ],
     [
      [
       "power",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-jade-max-5",
  "name": "Silkbind Jade",
  "variant": "Max · 5 god rolls",
  "path": "silkbind",
  "role": "DPS",
  "weapons": "Vernal Umbrella + Inkwell Fan",
  "set": "Mistwillow (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Blossom Barrage, Star Reacher, 3rd + 4th Inner Ways, Morale Chant, +, Thunderous Bloom, *, or, Breaking Point, +, Thunderous Bloom",
  "stats": "12 Max + 10 Power + 7 crit + 3 Agility + 1 Precision",
  "godRolls": "1 Art of Umbrella + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Affinity, Silkbind Attack/Formless Attack",
  "avoid": [
   "affinity",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "crit": 7,
   "agility": 3,
   "precision": 1,
   "art": 1,
   "allMartial": 2,
   "boss": 2,
   "flex": 2
  },
  "attune": [
   "Vernal Umbrella - Frequent Projectile DMG Boost"
  ],
  "pieces": [
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "fan",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "agility",
       "crit",
       "minPhys",
       "precision"
      ],
      [
       "art"
      ]
     ],
     [
      [
       "agility",
       "crit",
       "minPhys",
       "precision"
      ],
      [
       "art"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "agility",
       "minPhys",
       "precision",
       "crit",
       "mystic"
      ],
      []
     ],
     [
      [
       "agility",
       "minPhys",
       "precision",
       "crit",
       "mystic"
      ],
      []
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "agility",
       "minPhys",
       "precision",
       "crit",
       "mystic"
      ],
      []
     ],
     [
      [
       "agility",
       "minPhys",
       "precision",
       "crit",
       "mystic"
      ],
      []
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power",
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power",
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-jade-max-7",
  "name": "Silkbind Jade",
  "variant": "Max · 7 god rolls",
  "path": "silkbind",
  "role": "DPS",
  "weapons": "Vernal Umbrella + Inkwell Fan",
  "set": "Mistwillow (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Blossom Barrage, Star Reacher, 3rd + 4th Inner Ways, Morale Chant, +, Thunderous Bloom, or, Breaking Point, +, Thunderous Bloom",
  "stats": "12 Max + 8 Power + 7 crit + 2 Agility + 1 Precision",
  "godRolls": "1 Art of Umbrella + 2 All Martial boost + 2 All Mystic Skill DMG Boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Affinity, Silkbind Attack/Formless Attack",
  "avoid": [
   "affinity",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 8,
   "crit": 7,
   "agility": 2,
   "precision": 1,
   "art": 1,
   "allMartial": 2,
   "mystic": 2,
   "boss": 2,
   "flex": 3
  },
  "attune": [
   "Vernal Umbrella - Frequent Projectile DMG Boost"
  ],
  "pieces": [
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "fan",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility",
       "momentum"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility",
       "momentum"
      ],
      []
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "agility",
       "crit",
       "precision"
      ],
      []
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "agility",
       "crit",
       "precision"
      ],
      []
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power",
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power",
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-jade-max-8",
  "name": "Silkbind Jade",
  "variant": "Max · 8 god rolls",
  "path": "silkbind",
  "role": "DPS",
  "weapons": "Vernal Umbrella + Inkwell Fan",
  "set": "Mistwillow (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Blossom Barrage, Star Reacher, 3rd + 4th Inner Ways, Morale Chant, +, Thunderous Bloom, or, Breaking Point, +, Thunderous Bloom",
  "stats": "12 Max + 8 Power + 7 crit + 2 Agility + 1 Precision",
  "godRolls": "1 Art of Umbrella + 1 Art of Fan + 2 All Martial boost + 2 All Mystic Skill DMG Boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Affinity, Silkbind Attack/Formless Attack",
  "avoid": [
   "affinity",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 8,
   "crit": 7,
   "agility": 2,
   "precision": 1,
   "art": 2,
   "allMartial": 2,
   "mystic": 2,
   "boss": 2,
   "flex": 2
  },
  "attune": [
   "Vernal Umbrella - Frequent Projectile DMG Boost"
  ],
  "pieces": [
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "fan",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "crit",
       "precision"
      ],
      []
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "agility",
       "crit",
       "precision"
      ],
      []
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "agility",
       "crit",
       "precision"
      ],
      []
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power",
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power",
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      []
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-jade-min-7",
  "name": "Silkbind Jade",
  "variant": "Min · 7 god rolls",
  "path": "silkbind",
  "role": "DPS",
  "weapons": "Vernal Umbrella + Inkwell Fan",
  "set": "Mistwillow (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Blossom Barrage, Star Reacher, 3rd + 4th Inner Ways, Morale Chant, +, Thunderous Bloom, or, Breaking Point, +, Thunderous Bloom",
  "stats": "12 Min + 8 Agility + 5 crit + 1 Precision + 3 Silkbind Attack/Formless Attack + 2 Max Formless",
  "godRolls": "1 Art of Umbrella + 2 All Martial boost + 2 Mystic Skill DMG Boost + 2 Dmg vs boss",
  "armorRule": "",
  "priority": "Max Silkbind/Formless ≥ Min Other Path > Min Silkbind/Formless > Max Other Path",
  "avoidText": "Affinity, Power, Momentum",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 5,
   "precision": 1,
   "attr": 5,
   "art": 1,
   "allMartial": 2,
   "mystic": 2,
   "boss": 2,
   "flex": 2
  },
  "attune": [
   "Vernal Umbrella - Frequent Projectile DMG Boost"
  ],
  "pieces": [
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "fan",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ],
     [
      [
       "maxVoid",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "mystic",
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ],
     [
      [
       "mystic",
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "mystic",
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ],
     [
      [
       "mystic",
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-jade-min-8",
  "name": "Silkbind Jade",
  "variant": "Min · 8 god rolls",
  "path": "silkbind",
  "role": "DPS",
  "weapons": "Vernal Umbrella + Inkwell Fan",
  "set": "Mistwillow (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Blossom Barrage, Star Reacher, 3rd + 4th Inner Ways, Morale Chant, +, Thunderous Bloom, or, Breaking Point, +, Thunderous Bloom",
  "stats": "12 Min + 8 Agility + 5 crit + 1 Precision + 4 Silkbind Attack/Formless Attack + 2 Max Formless",
  "godRolls": "1 Art of Umbrella + 2 All Martial boost + 2 Mystic Skill DMG Boost + 2 Dmg vs boss",
  "armorRule": "",
  "priority": "Max Silkbind/Formless ≥ Min Other Path > Min Silkbind/Formless > Max Other Path",
  "avoidText": "Affinity, Power, Momentum",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 5,
   "precision": 1,
   "attr": 6,
   "art": 1,
   "allMartial": 2,
   "mystic": 2,
   "boss": 2,
   "flex": 1
  },
  "attune": [
   "Vernal Umbrella - Frequent Projectile DMG Boost"
  ],
  "pieces": [
   {
    "slot": "umbrella",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "fan",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "art",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ],
     [
      [
       "maxVoid",
       "art",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "mystic",
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ],
     [
      [
       "mystic",
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "mystic",
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ],
     [
      [
       "mystic",
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-wings-max",
  "name": "Silkbind Wings",
  "variant": "Max",
  "path": "silkbind",
  "role": "Support DPS",
  "weapons": "Willowbend Fan + Museflow Waist Drum",
  "set": "Cloudshear (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Harmony Song, Zephyr Whispers, Morale Chant, 4th Inner Way, Ink and Strings, or, Breaking Point, *",
  "stats": "12 Max + 9 Power + 8 crit + 3 Precision + 3 Agility",
  "godRolls": "1 Art of Drum + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "",
  "priority": "",
  "avoidText": "Affinity, Momentum, Attribute Attack: usable, but not recommended on Max Build",
  "avoid": [
   "affinity",
   "momentum",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 9,
   "crit": 8,
   "precision": 3,
   "agility": 3,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Museflow Waist Drum - Special Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "fan",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "drum",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "maxVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "precision",
       "crit",
       "agility"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility",
       "mystic"
      ],
      [
       "max_silkbind"
      ]
     ],
     [
      [
       "crit",
       "precision",
       "agility",
       "mystic"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility",
       "mystic"
      ],
      [
       "max_silkbind"
      ]
     ],
     [
      [
       "crit",
       "precision",
       "agility",
       "mystic"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power",
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      [
       "max_silkbind"
      ]
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power",
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      [
       "max_silkbind"
      ]
     ],
     [
      [
       "power",
       "crit",
       "precision",
       "agility"
      ],
      [
       "max_silkbind"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "silkbind-wings-min",
  "name": "Silkbind Wings",
  "variant": "Min",
  "path": "silkbind",
  "role": "Support DPS",
  "weapons": "Willowbend Fan + Museflow Waist Drum",
  "set": "Cloudshear (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Harmony Song, Zephyr Whispers, Morale Chant, 4th Inner Way, Ink and Strings, or, Breaking Point, *",
  "stats": "12 Min + 8 Agility + 6 crit + 3 Precision + 4 Silkbind Attack/Formless Attack",
  "godRolls": "1 Art of Drum + 2 All Martial boost + 2 Mystic Skill DMG Boost + 2 Dmg vs boss",
  "armorRule": "",
  "priority": "Max Silkbind/Formless ≥ Min Other Path > Min Silkbind/Formless > Max Other Path",
  "avoidText": "Affinity, Power, Momentum",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 6,
   "precision": 3,
   "attr": 4,
   "art": 1,
   "allMartial": 2,
   "mystic": 2,
   "boss": 2
  },
  "attune": [
   "Museflow Waist Drum - Special Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "fan",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "drum",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "precision",
       "crit"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "mystic"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_silkbind",
       "precision",
       "crit"
      ],
      [
       "minOtherPath",
       "min_silkbind"
      ]
     ]
    ]
   }
  ]
 },
 {
  "id": "stonesplit-might-max",
  "name": "Stonesplit Might",
  "variant": "Max",
  "path": "stonesplit",
  "role": "Tank / DPS",
  "weapons": "Thundercry Blade + Stormbreaker Spear",
  "set": "Rainwhisper (4-piece)",
  "bow": "Precision Bow",
  "innerWays": "Exquisite Scenery, Art of Resistance, Throat-Piercing Art, 4th Inner Way, Morale Chant, or, Battle Anthem, or, Adaptive Steel, or, Envigorated Warrior, or, Breaking Point",
  "stats": "12 Max + 10 Power + 5 Momentum + 5 crit + 1 Agility + 2 Precision",
  "godRolls": "1 Art of Mo Blade + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "at most 2 Power per piece (initial line included)",
  "priority": "",
  "avoidText": "Min Physical Attack, Affinity (except with Adaptive Steel or Envigorated Warrior)",
  "avoid": [
   "minPhys",
   "affinity"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "momentum": 5,
   "crit": 5,
   "agility": 1,
   "precision": 2,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Thundercry Blade Charged Skill DMG Boost"
  ],
  "pieces": [
   {
    "slot": "moBlade",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "agility"
      ]
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "maxVoid",
       "agility"
      ]
     ]
    ]
   },
   {
    "slot": "spear",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "agility"
      ]
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "maxVoid",
       "agility"
      ]
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "maxVoid",
       "agility"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "agility"
      ]
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "max_stonesplit",
       "agility"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "agility"
      ]
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "max_stonesplit",
       "agility"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "agility"
      ]
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "max_stonesplit",
       "agility"
      ]
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "max_stonesplit",
       "agility"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "agility"
      ]
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "max_stonesplit",
       "agility"
      ]
     ],
     [
      [
       "momentum",
       "crit",
       "precision"
      ],
      [
       "affinity",
       "max_stonesplit",
       "agility"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "agility"
      ]
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "momentum"
      ],
      [
       "affinity",
       "max_stonesplit",
       "agility"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "agility"
      ]
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "momentum"
      ],
      [
       "affinity",
       "max_stonesplit",
       "agility"
      ]
     ]
    ]
   }
  ],
  "flexibleExtra": "agility"
 },
 {
  "id": "stonesplit-strength-max",
  "name": "Stonesplit Strength",
  "variant": "Max",
  "path": "stonesplit",
  "role": "DPS",
  "weapons": "Phalanxbane Blade + Snowparting Blade",
  "set": "Cleftpeak (4-piece)",
  "bow": "Critical Bow",
  "innerWays": "Throat-Piercing Art, Frost-Clad Night, 3rd + 4th Inner Ways, Phalanxbane, Steadfast Devotion, +, Morale Chant, or, Snowparting, Morale Chant, +, Breaking Point",
  "stats": "12 Max + 10 Power + 6 crit + 2 Precision + 3 Agility + 2 Min",
  "godRolls": "1 Art of Mo Blade + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "",
  "priority": "",
  "avoidText": "Affinity, Momentum, Stonesplit Attack/Formless Attack",
  "avoid": [
   "affinity",
   "momentum",
   "attr"
  ],
  "budget": {
   "maxPhys": 12,
   "power": 10,
   "crit": 6,
   "precision": 2,
   "agility": 3,
   "minPhys": 2,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Phalanxbane Blade - Charged Skill DMG Boost",
   "Snowparting Blade - Light/Heavy Attack Varied Combo DMG Boost"
  ],
  "pieces": [
   {
    "slot": "moBlade",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "hengBlade",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "power"
      ],
      []
     ],
     [
      [
       "maxPhys"
      ],
      []
     ],
     [
      [
       "power"
      ],
      [
       "minPhys"
      ]
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "crit",
       "precision",
       "agility"
      ],
      [
       "minPhys"
      ]
     ]
    ]
   }
  ],
  "flexibleExtra": "minPhys"
 },
 {
  "id": "stonesplit-strength-min",
  "name": "Stonesplit Strength",
  "variant": "Min",
  "path": "stonesplit",
  "role": "DPS",
  "weapons": "Phalanxbane Blade + Snowparting Blade",
  "set": "Cleftpeak (4-piece)",
  "bow": "Critical Bow",
  "innerWays": "Throat-Piercing Art, Frost-Clad Night, 3rd + 4th Inner Ways, Phalanxbane, Steadfast Devotion, +, Morale Chant, or, Envigorated Warrior, or, Snowparting, Morale Chant, +, Breaking Point, or, Envigorated Warrior",
  "stats": "12 Min + 8 Agility + 4 crit + 2 Precision + 8 Stonesplit Attack/Formless Attack + 1 Min other-path Attack",
  "godRolls": "1 Art of Mo Blade + 2 All Martial boost + 2 Dmg vs boss",
  "armorRule": "",
  "priority": "Max Stonesplit/Formless > Min Stonesplit/Formless = Min Other Path > Max Other Path",
  "avoidText": "Affinity, Power, Momentum",
  "avoid": [
   "affinity",
   "power",
   "momentum"
  ],
  "budget": {
   "minPhys": 12,
   "agility": 8,
   "crit": 4,
   "precision": 2,
   "attr": 9,
   "art": 1,
   "allMartial": 2,
   "boss": 2
  },
  "attune": [
   "Phalanxbane Blade - Charged Skill DMG Boost",
   "Snowparting Blade - Light/Heavy Attack Varied Combo DMG Boost"
  ],
  "pieces": [
   {
    "slot": "moBlade",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "art"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "hengBlade",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "maxVoid",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ],
     [
      [
       "maxVoid",
       "crit",
       "precision"
      ],
      [
       "minVoid"
      ]
     ]
    ]
   },
   {
    "slot": "disc",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_stonesplit",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_stonesplit"
      ]
     ]
    ]
   },
   {
    "slot": "pendant",
    "lines": [
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "allMartial"
      ],
      []
     ],
     [
      [
       "max_stonesplit",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_stonesplit"
      ]
     ]
    ]
   },
   {
    "slot": "helmet",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_stonesplit",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_stonesplit"
      ]
     ],
     [
      [
       "max_stonesplit",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_stonesplit"
      ]
     ]
    ]
   },
   {
    "slot": "chest",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "max_stonesplit",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_stonesplit"
      ]
     ],
     [
      [
       "max_stonesplit",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_stonesplit"
      ]
     ]
    ]
   },
   {
    "slot": "greaves",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_stonesplit",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_stonesplit"
      ]
     ]
    ]
   },
   {
    "slot": "bracers",
    "lines": [
     [
      [
       "crit",
       "precision"
      ],
      []
     ],
     [
      [
       "minPhys"
      ],
      []
     ],
     [
      [
       "agility"
      ],
      []
     ],
     [
      [
       "boss"
      ],
      []
     ],
     [
      [
       "max_stonesplit",
       "crit",
       "precision"
      ],
      [
       "minOtherPath",
       "min_stonesplit"
      ]
     ]
    ]
   }
  ]
 }
];
