// Auto-generated from BodyParts3D 4.0 via decks.py + build.py
export interface AetherPartMeta {
  v: [number, number];
  i: [number, number];
  w: number;
  t: number[];
  c: [number, number, number];
}

export interface AetherTermMeta {
  la: string;
  de: string;
  en: string;
  parts: number[];
  fma: string[];
}

export interface AetherDeckManifest {
  key: string;
  title: string;
  de: string;
  size: [number, number, number];
  posBytes: number;
  parts: AetherPartMeta[];
  terms: AetherTermMeta[];
  contextFma: string[];
}

export const AETHER_DECKS: Record<string, AetherDeckManifest> = {
  "cranium": {
    "key": "cranium",
    "title": "Cranium",
    "de": "Schädel",
    "size": [
      0.70387,
      1.0,
      0.97213
    ],
    "posBytes": 255132,
    "parts": [
      {
        "v": [
          0,
          26541
        ],
        "i": [
          0,
          129324
        ],
        "w": 0,
        "t": [],
        "c": [
          -0.0149,
          -0.0658,
          0.3164
        ]
      },
      {
        "v": [
          26541,
          2738
        ],
        "i": [
          258648,
          14133
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          0.0027,
          -0.0721,
          0.2622
        ]
      },
      {
        "v": [
          29279,
          1705
        ],
        "i": [
          286916,
          9207
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          0.0103,
          0.1603,
          0.24
        ]
      },
      {
        "v": [
          30984,
          319
        ],
        "i": [
          305332,
          1197
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          -0.0121,
          -0.1768,
          0.3097
        ]
      },
      {
        "v": [
          31303,
          225
        ],
        "i": [
          307728,
          1197
        ],
        "w": 0,
        "t": [
          11
        ],
        "c": [
          0.0037,
          -0.0772,
          0.3338
        ]
      },
      {
        "v": [
          31528,
          1572
        ],
        "i": [
          310124,
          6678
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.0,
          -0.2156,
          0.3319
        ]
      },
      {
        "v": [
          33100,
          237
        ],
        "i": [
          323480,
          1197
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          -0.0047,
          -0.0522,
          0.4325
        ]
      },
      {
        "v": [
          33337,
          448
        ],
        "i": [
          325876,
          2325
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          -0.0026,
          -0.1755,
          0.2038
        ]
      },
      {
        "v": [
          33785,
          3334
        ],
        "i": [
          330528,
          16635
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          -0.0056,
          0.2924,
          -0.1642
        ]
      },
      {
        "v": [
          37119,
          1260
        ],
        "i": [
          363800,
          6258
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          -0.0176,
          -0.0755,
          -0.011
        ]
      },
      {
        "v": [
          38379,
          387
        ],
        "i": [
          376316,
          1896
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          0.0128,
          -0.1054,
          0.2693
        ]
      },
      {
        "v": [
          38766,
          594
        ],
        "i": [
          380108,
          3537
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          0.0041,
          -0.3203,
          0.2171
        ]
      },
      {
        "v": [
          39360,
          1401
        ],
        "i": [
          387184,
          7902
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          0.0032,
          -0.0259,
          -0.2829
        ]
      },
      {
        "v": [
          40761,
          988
        ],
        "i": [
          402988,
          5175
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          0.0036,
          -0.062,
          0.1415
        ]
      },
      {
        "v": [
          41749,
          773
        ],
        "i": [
          413340,
          4578
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          0.0009,
          -0.1553,
          0.221
        ]
      }
    ],
    "terms": [
      {
        "la": "os frontale",
        "de": "Stirnbein",
        "en": "frontal bone",
        "parts": [
          2
        ],
        "fma": [
          "FMA52734"
        ]
      },
      {
        "la": "os parietale",
        "de": "Scheitelbein",
        "en": "parietal bone",
        "parts": [
          8
        ],
        "fma": [
          "FMA52788",
          "FMA52789"
        ]
      },
      {
        "la": "os occipitale",
        "de": "Hinterhauptsbein",
        "en": "occipital bone",
        "parts": [
          12
        ],
        "fma": [
          "FMA52735"
        ]
      },
      {
        "la": "os temporale",
        "de": "Schläfenbein",
        "en": "temporal bone",
        "parts": [
          9
        ],
        "fma": [
          "FMA52738",
          "FMA52739"
        ]
      },
      {
        "la": "os sphenoidale",
        "de": "Keilbein",
        "en": "sphenoid bone",
        "parts": [
          13
        ],
        "fma": [
          "FMA52736"
        ]
      },
      {
        "la": "os ethmoidale",
        "de": "Siebbein",
        "en": "ethmoid bone",
        "parts": [
          1
        ],
        "fma": [
          "FMA52740"
        ]
      },
      {
        "la": "os zygomaticum",
        "de": "Jochbein",
        "en": "zygomatic bone",
        "parts": [
          10
        ],
        "fma": [
          "FMA52892",
          "FMA52893"
        ]
      },
      {
        "la": "maxilla",
        "de": "Oberkiefer",
        "en": "maxilla",
        "parts": [
          5
        ],
        "fma": [
          "FMA53649",
          "FMA53650"
        ]
      },
      {
        "la": "mandibula",
        "de": "Unterkiefer",
        "en": "mandible",
        "parts": [
          11
        ],
        "fma": [
          "FMA52748"
        ]
      },
      {
        "la": "os nasale",
        "de": "Nasenbein",
        "en": "nasal bone",
        "parts": [
          6
        ],
        "fma": [
          "FMA53647",
          "FMA53648"
        ]
      },
      {
        "la": "vomer",
        "de": "Pflugscharbein",
        "en": "vomer",
        "parts": [
          14
        ],
        "fma": [
          "FMA9710"
        ]
      },
      {
        "la": "os lacrimale",
        "de": "Tränenbein",
        "en": "lacrimal bone",
        "parts": [
          4
        ],
        "fma": [
          "FMA53645",
          "FMA53646"
        ]
      },
      {
        "la": "os palatinum",
        "de": "Gaumenbein",
        "en": "palatine bone",
        "parts": [
          7
        ],
        "fma": [
          "FMA53655",
          "FMA53656"
        ]
      },
      {
        "la": "concha nasalis inferior",
        "de": "Untere Nasenmuschel",
        "en": "inferior nasal concha",
        "parts": [
          3
        ],
        "fma": [
          "FMA54737",
          "FMA54738"
        ]
      }
    ],
    "contextFma": [
      "FMA46565"
    ]
  },
  "cor": {
    "key": "cor",
    "title": "Cor",
    "de": "Herz",
    "size": [
      0.83609,
      1.0,
      0.889
    ],
    "posBytes": 206688,
    "parts": [
      {
        "v": [
          0,
          1107
        ],
        "i": [
          0,
          6039
        ],
        "w": 0,
        "t": [
          2,
          12
        ],
        "c": [
          0.0273,
          0.0577,
          0.2136
        ]
      },
      {
        "v": [
          1107,
          1031
        ],
        "i": [
          12080,
          5511
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          0.1569,
          -0.2299,
          0.0995
        ]
      },
      {
        "v": [
          2138,
          1387
        ],
        "i": [
          23104,
          7200
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          -0.0034,
          -0.231,
          0.236
        ]
      },
      {
        "v": [
          3525,
          3629
        ],
        "i": [
          37504,
          18894
        ],
        "w": 0,
        "t": [
          1,
          3,
          9
        ],
        "c": [
          0.0783,
          -0.2118,
          -0.0355
        ]
      },
      {
        "v": [
          7154,
          5233
        ],
        "i": [
          75292,
          29253
        ],
        "w": 0,
        "t": [
          0,
          2,
          10
        ],
        "c": [
          -0.152,
          -0.2241,
          0.1459
        ]
      },
      {
        "v": [
          12387,
          6014
        ],
        "i": [
          133800,
          33264
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          -0.261,
          -0.105,
          0.0728
        ]
      },
      {
        "v": [
          18401,
          2609
        ],
        "i": [
          200328,
          14295
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          -0.0033,
          -0.0373,
          -0.1121
        ]
      },
      {
        "v": [
          21010,
          398
        ],
        "i": [
          228920,
          2040
        ],
        "w": 0,
        "t": [
          1,
          3,
          9,
          11
        ],
        "c": [
          -0.0044,
          -0.0039,
          0.0157
        ]
      },
      {
        "v": [
          21408,
          275
        ],
        "i": [
          233000,
          1527
        ],
        "w": 0,
        "t": [
          3,
          11
        ],
        "c": [
          -0.0282,
          -0.0249,
          0.0917
        ]
      },
      {
        "v": [
          21683,
          3189
        ],
        "i": [
          236056,
          15684
        ],
        "w": 0,
        "t": [
          14
        ],
        "c": [
          0.2479,
          -0.2113,
          0.2867
        ]
      },
      {
        "v": [
          24872,
          1103
        ],
        "i": [
          267424,
          5013
        ],
        "w": 0,
        "t": [
          15
        ],
        "c": [
          0.2616,
          -0.195,
          -0.0521
        ]
      },
      {
        "v": [
          25975,
          209
        ],
        "i": [
          277452,
          1197
        ],
        "w": 0,
        "t": [
          16
        ],
        "c": [
          -0.0472,
          -0.2729,
          -0.1062
        ]
      },
      {
        "v": [
          26184,
          1509
        ],
        "i": [
          279848,
          7821
        ],
        "w": 0,
        "t": [],
        "c": [
          -0.0676,
          -0.2029,
          0.1965
        ]
      },
      {
        "v": [
          27693,
          4889
        ],
        "i": [
          295492,
          23148
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          0.0179,
          -0.3309,
          0.174
        ]
      },
      {
        "v": [
          32582,
          745
        ],
        "i": [
          341788,
          4314
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          0.0537,
          -0.0754,
          -0.1965
        ]
      },
      {
        "v": [
          33327,
          462
        ],
        "i": [
          350416,
          2157
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          0.0301,
          0.1871,
          0.1487
        ]
      },
      {
        "v": [
          33789,
          220
        ],
        "i": [
          354732,
          1197
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          -0.0535,
          0.3439,
          -0.1067
        ]
      },
      {
        "v": [
          34009,
          229
        ],
        "i": [
          357128,
          1188
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          -0.0838,
          0.106,
          0.0618
        ]
      },
      {
        "v": [
          34238,
          210
        ],
        "i": [
          359504,
          1197
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.2582,
          0.3145,
          0.0141
        ]
      }
    ],
    "terms": [
      {
        "la": "atrium dextrum",
        "de": "Rechter Vorhof",
        "en": "right atrium",
        "parts": [
          4,
          5
        ],
        "fma": [
          "FMA7096"
        ]
      },
      {
        "la": "atrium sinistrum",
        "de": "Linker Vorhof",
        "en": "left atrium",
        "parts": [
          3,
          6,
          7
        ],
        "fma": [
          "FMA7097"
        ]
      },
      {
        "la": "ventriculus dexter",
        "de": "Rechte Herzkammer",
        "en": "right ventricle",
        "parts": [
          0,
          2,
          4
        ],
        "fma": [
          "FMA7098"
        ]
      },
      {
        "la": "ventriculus sinister",
        "de": "Linke Herzkammer",
        "en": "left ventricle",
        "parts": [
          1,
          3,
          7,
          8
        ],
        "fma": [
          "FMA7101"
        ]
      },
      {
        "la": "aorta ascendens",
        "de": "Aufsteigende Aorta",
        "en": "ascending aorta",
        "parts": [
          17
        ],
        "fma": [
          "FMA3736"
        ]
      },
      {
        "la": "arcus aortae",
        "de": "Aortenbogen",
        "en": "arch of aorta",
        "parts": [
          16
        ],
        "fma": [
          "FMA3768"
        ]
      },
      {
        "la": "truncus pulmonalis",
        "de": "Lungenarterienstamm",
        "en": "pulmonary trunk",
        "parts": [
          15
        ],
        "fma": [
          "FMA8612"
        ]
      },
      {
        "la": "vena cava superior",
        "de": "Obere Hohlvene",
        "en": "superior vena cava",
        "parts": [
          18
        ],
        "fma": [
          "FMA4720"
        ]
      },
      {
        "la": "venae pulmonales",
        "de": "Lungenvenen",
        "en": "pulmonary veins",
        "parts": [
          14
        ],
        "fma": [
          "FMA49911",
          "FMA49913",
          "FMA49914",
          "FMA49916"
        ]
      },
      {
        "la": "valva mitralis",
        "de": "Mitralklappe",
        "en": "mitral valve",
        "parts": [
          3,
          7
        ],
        "fma": [
          "FMA7235"
        ]
      },
      {
        "la": "valva tricuspidalis",
        "de": "Trikuspidalklappe",
        "en": "tricuspid valve",
        "parts": [
          4
        ],
        "fma": [
          "FMA7234"
        ]
      },
      {
        "la": "valva aortae",
        "de": "Aortenklappe",
        "en": "aortic valve",
        "parts": [
          7,
          8
        ],
        "fma": [
          "FMA7236"
        ]
      },
      {
        "la": "valva trunci pulmonalis",
        "de": "Pulmonalklappe",
        "en": "pulmonary valve",
        "parts": [
          0
        ],
        "fma": [
          "FMA7246"
        ]
      },
      {
        "la": "arteria coronaria dextra",
        "de": "Rechte Koronararterie",
        "en": "right coronary artery",
        "parts": [
          13
        ],
        "fma": [
          "FMA3802",
          "FMA3815",
          "FMA3818",
          "FMA3837",
          "FMA3840"
        ]
      },
      {
        "la": "ramus interventricularis anterior",
        "de": "RIVA / LAD",
        "en": "anterior interventricular branch",
        "parts": [
          9
        ],
        "fma": [
          "FMA3862"
        ]
      },
      {
        "la": "ramus circumflexus",
        "de": "RCX",
        "en": "circumflex branch",
        "parts": [
          10
        ],
        "fma": [
          "FMA3895"
        ]
      },
      {
        "la": "sinus coronarius",
        "de": "Koronarsinus",
        "en": "coronary sinus",
        "parts": [
          11
        ],
        "fma": [
          "FMA4706"
        ]
      }
    ],
    "contextFma": [
      "FMA7088",
      "FMA3736",
      "FMA3768",
      "FMA8612",
      "FMA4720",
      "FMA49911",
      "FMA49913",
      "FMA49914",
      "FMA49916"
    ]
  },
  "thorax": {
    "key": "thorax",
    "title": "Thorax",
    "de": "Brustkorb",
    "size": [
      0.86744,
      1.0,
      0.57031
    ],
    "posBytes": 219596,
    "parts": [
      {
        "v": [
          0,
          211
        ],
        "i": [
          0,
          1197
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          0.0001,
          -0.0599,
          0.2662
        ]
      },
      {
        "v": [
          211,
          10250
        ],
        "i": [
          2396,
          31236
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          -0.0019,
          0.0112,
          -0.1268
        ]
      },
      {
        "v": [
          10461,
          300
        ],
        "i": [
          64868,
          1197
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          -0.004,
          0.4657,
          -0.0997
        ]
      },
      {
        "v": [
          10761,
          1009
        ],
        "i": [
          67264,
          2730
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          0.0049,
          0.0552,
          0.2355
        ]
      },
      {
        "v": [
          11770,
          13715
        ],
        "i": [
          72724,
          78243
        ],
        "w": 0,
        "t": [],
        "c": [
          -0.0083,
          0.0054,
          -0.0167
        ]
      },
      {
        "v": [
          25485,
          1516
        ],
        "i": [
          229212,
          9048
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          -0.0154,
          -0.3522,
          -0.1474
        ]
      },
      {
        "v": [
          27001,
          646
        ],
        "i": [
          247308,
          3852
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          -0.0062,
          0.3791,
          -0.0385
        ]
      },
      {
        "v": [
          27647,
          1126
        ],
        "i": [
          255012,
          6582
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          -0.0089,
          0.3297,
          -0.033
        ]
      },
      {
        "v": [
          28773,
          1981
        ],
        "i": [
          268176,
          11817
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.018,
          -0.0445,
          -0.101
        ]
      },
      {
        "v": [
          30754,
          231
        ],
        "i": [
          291812,
          1362
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          0.0004,
          0.354,
          -0.0064
        ]
      },
      {
        "v": [
          30985,
          5336
        ],
        "i": [
          294536,
          31968
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          -0.019,
          0.2663,
          -0.1536
        ]
      },
      {
        "v": [
          36321,
          278
        ],
        "i": [
          358472,
          1494
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          0.0008,
          0.2561,
          0.1325
        ]
      }
    ],
    "terms": [
      {
        "la": "manubrium sterni",
        "de": "Handgriff des Brustbeins",
        "en": "manubrium",
        "parts": [
          11
        ],
        "fma": [
          "FMA7486"
        ]
      },
      {
        "la": "corpus sterni",
        "de": "Brustbeinkörper",
        "en": "body of sternum",
        "parts": [
          3
        ],
        "fma": [
          "FMA7487"
        ]
      },
      {
        "la": "processus xiphoideus",
        "de": "Schwertfortsatz",
        "en": "xiphoid process",
        "parts": [
          0
        ],
        "fma": [
          "FMA7488"
        ]
      },
      {
        "la": "clavicula",
        "de": "Schlüsselbein",
        "en": "clavicle",
        "parts": [
          9
        ],
        "fma": [
          "FMA13322",
          "FMA13323"
        ]
      },
      {
        "la": "scapula",
        "de": "Schulterblatt",
        "en": "scapula",
        "parts": [
          10
        ],
        "fma": [
          "FMA13395",
          "FMA13396"
        ]
      },
      {
        "la": "costa prima",
        "de": "Erste Rippe",
        "en": "first rib",
        "parts": [
          6
        ],
        "fma": [
          "FMA7857",
          "FMA7987"
        ]
      },
      {
        "la": "costa secunda",
        "de": "Zweite Rippe",
        "en": "second rib",
        "parts": [
          7
        ],
        "fma": [
          "FMA7882",
          "FMA8012"
        ]
      },
      {
        "la": "costa septima",
        "de": "Siebte Rippe - letzte echte Rippe",
        "en": "seventh rib",
        "parts": [
          8
        ],
        "fma": [
          "FMA8229",
          "FMA8256"
        ]
      },
      {
        "la": "costae fluctuantes",
        "de": "Freie Rippen (11 + 12)",
        "en": "floating ribs",
        "parts": [
          5
        ],
        "fma": [
          "FMA8531",
          "FMA8532",
          "FMA8533",
          "FMA8534"
        ]
      },
      {
        "la": "vertebrae thoracicae",
        "de": "Brustwirbel",
        "en": "thoracic vertebrae",
        "parts": [
          1
        ],
        "fma": [
          "FMA9140"
        ]
      },
      {
        "la": "vertebra prominens",
        "de": "7. Halswirbel",
        "en": "seventh cervical vertebra",
        "parts": [
          2
        ],
        "fma": [
          "FMA12525"
        ]
      }
    ],
    "contextFma": [
      "FMA7480",
      "FMA12525",
      "FMA13322",
      "FMA13323",
      "FMA13395",
      "FMA13396"
    ]
  },
  "pulmo": {
    "key": "pulmo",
    "title": "Pulmo",
    "de": "Bronchial- & Gefäßbaum",
    "size": [
      0.60491,
      1.0,
      0.45169
    ],
    "posBytes": 180116,
    "parts": [
      {
        "v": [
          0,
          6540
        ],
        "i": [
          0,
          29493
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          -0.0146,
          0.239,
          -0.0513
        ]
      },
      {
        "v": [
          6540,
          1171
        ],
        "i": [
          58988,
          5484
        ],
        "w": 0,
        "t": [
          3,
          6
        ],
        "c": [
          0.2013,
          0.1003,
          -0.0075
        ]
      },
      {
        "v": [
          7711,
          8912
        ],
        "i": [
          69956,
          41298
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          0.0003,
          0.0338,
          -0.1286
        ]
      },
      {
        "v": [
          16623,
          2338
        ],
        "i": [
          152552,
          11142
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          -0.1577,
          0.0625,
          0.029
        ]
      },
      {
        "v": [
          18961,
          609
        ],
        "i": [
          174836,
          3150
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          0.0811,
          0.1824,
          -0.0859
        ]
      },
      {
        "v": [
          19570,
          675
        ],
        "i": [
          181136,
          3402
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          -0.0686,
          0.1794,
          -0.0779
        ]
      },
      {
        "v": [
          20245,
          656
        ],
        "i": [
          187940,
          3798
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          -0.0047,
          0.3681,
          -0.0445
        ]
      },
      {
        "v": [
          20901,
          9118
        ],
        "i": [
          195536,
          52206
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.0008,
          -0.1974,
          -0.018
        ]
      }
    ],
    "terms": [
      {
        "la": "trachea",
        "de": "Luftröhre",
        "en": "trachea",
        "parts": [
          6
        ],
        "fma": [
          "FMA7394"
        ]
      },
      {
        "la": "bronchus principalis dexter",
        "de": "Rechter Hauptbronchus",
        "en": "right main bronchus",
        "parts": [
          5
        ],
        "fma": [
          "FMA7395"
        ]
      },
      {
        "la": "bronchus principalis sinister",
        "de": "Linker Hauptbronchus",
        "en": "left main bronchus",
        "parts": [
          4
        ],
        "fma": [
          "FMA7396"
        ]
      },
      {
        "la": "lobus superior",
        "de": "Oberlappen",
        "en": "upper lobe",
        "parts": [
          0,
          1
        ],
        "fma": [
          "FMA7333",
          "FMA7370"
        ]
      },
      {
        "la": "lobus medius",
        "de": "Mittellappen (nur rechts)",
        "en": "middle lobe",
        "parts": [
          3
        ],
        "fma": [
          "FMA7383"
        ]
      },
      {
        "la": "lobus inferior",
        "de": "Unterlappen",
        "en": "lower lobe",
        "parts": [
          2
        ],
        "fma": [
          "FMA7337",
          "FMA7371"
        ]
      },
      {
        "la": "lingula",
        "de": "Lingula - linker Oberlappen",
        "en": "lingula",
        "parts": [
          1
        ],
        "fma": [
          "FMA7374",
          "FMA7375"
        ]
      },
      {
        "la": "diaphragma",
        "de": "Zwerchfell",
        "en": "diaphragm",
        "parts": [
          7
        ],
        "fma": [
          "FMA13295"
        ]
      }
    ],
    "contextFma": [
      "FMA7394",
      "FMA7395",
      "FMA7396",
      "FMA7333",
      "FMA7337",
      "FMA7370",
      "FMA7371",
      "FMA7383",
      "FMA13295"
    ]
  },
  "encephalon": {
    "key": "encephalon",
    "title": "Encephalon",
    "de": "Gehirn",
    "size": [
      0.78918,
      0.94265,
      1.0
    ],
    "posBytes": 230900,
    "parts": [
      {
        "v": [
          0,
          1668
        ],
        "i": [
          0,
          8859
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          -0.0077,
          0.1252,
          -0.3259
        ]
      },
      {
        "v": [
          1668,
          3620
        ],
        "i": [
          17720,
          17553
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          -0.0011,
          -0.0575,
          -0.0162
        ]
      },
      {
        "v": [
          5288,
          1086
        ],
        "i": [
          52828,
          5910
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          -0.003,
          0.1319,
          0.0044
        ]
      },
      {
        "v": [
          6374,
          1555
        ],
        "i": [
          64648,
          8169
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          -0.0044,
          0.1506,
          0.2126
        ]
      },
      {
        "v": [
          7929,
          2665
        ],
        "i": [
          80988,
          15018
        ],
        "w": 0,
        "t": [
          11
        ],
        "c": [
          -0.0012,
          -0.3145,
          -0.0777
        ]
      },
      {
        "v": [
          10594,
          4934
        ],
        "i": [
          111024,
          25635
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          -0.0022,
          -0.1796,
          -0.0151
        ]
      },
      {
        "v": [
          15528,
          10053
        ],
        "i": [
          162296,
          59220
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          -0.0017,
          -0.2025,
          -0.2112
        ]
      },
      {
        "v": [
          25581,
          1568
        ],
        "i": [
          280736,
          8370
        ],
        "w": 0,
        "t": [],
        "c": [
          -0.0101,
          0.2594,
          0.2199
        ]
      },
      {
        "v": [
          27149,
          1241
        ],
        "i": [
          297476,
          6780
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.0074,
          -0.0457,
          -0.0901
        ]
      },
      {
        "v": [
          28390,
          1627
        ],
        "i": [
          311036,
          8946
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          -0.0114,
          0.2724,
          -0.142
        ]
      },
      {
        "v": [
          30017,
          1898
        ],
        "i": [
          328928,
          10035
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          -0.0108,
          0.2784,
          -0.0569
        ]
      },
      {
        "v": [
          31915,
          2916
        ],
        "i": [
          349000,
          16014
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          -0.0058,
          0.2882,
          0.1877
        ]
      },
      {
        "v": [
          34831,
          2570
        ],
        "i": [
          381028,
          13662
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          -0.0061,
          0.2072,
          -0.3423
        ]
      },
      {
        "v": [
          37401,
          1082
        ],
        "i": [
          408352,
          5781
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          -0.0186,
          0.1805,
          -0.16
        ]
      }
    ],
    "terms": [
      {
        "la": "gyrus precentralis",
        "de": "Primär-motorischer Cortex",
        "en": "precentral gyrus",
        "parts": [
          10
        ],
        "fma": [
          "FMA72661",
          "FMA72662"
        ]
      },
      {
        "la": "gyrus postcentralis",
        "de": "Primär-somatosensibler Cortex",
        "en": "postcentral gyrus",
        "parts": [
          9
        ],
        "fma": [
          "FMA72665",
          "FMA72666"
        ]
      },
      {
        "la": "gyrus frontalis superior",
        "de": "Obere Stirnwindung",
        "en": "superior frontal gyrus",
        "parts": [
          11
        ],
        "fma": [
          "FMA72653",
          "FMA72654"
        ]
      },
      {
        "la": "gyrus frontalis inferior",
        "de": "Untere Stirnwindung - Broca",
        "en": "inferior frontal gyrus",
        "parts": [
          3
        ],
        "fma": [
          "FMA72657",
          "FMA72658"
        ]
      },
      {
        "la": "gyrus angularis",
        "de": "Winkelwindung",
        "en": "angular gyrus",
        "parts": [
          0
        ],
        "fma": [
          "FMA72669",
          "FMA72670"
        ]
      },
      {
        "la": "gyrus supramarginalis",
        "de": "Gyrus supramarginalis",
        "en": "supramarginal gyrus",
        "parts": [
          13
        ],
        "fma": [
          "FMA72667",
          "FMA72668"
        ]
      },
      {
        "la": "lobulus parietalis superior",
        "de": "Oberes Scheitelläppchen",
        "en": "superior parietal lobule",
        "parts": [
          12
        ],
        "fma": [
          "FMA72671",
          "FMA72672"
        ]
      },
      {
        "la": "gyrus temporalis medius",
        "de": "Mittlere Schläfenwindung",
        "en": "middle temporal gyrus",
        "parts": [
          8
        ],
        "fma": [
          "FMA72685",
          "FMA72686"
        ]
      },
      {
        "la": "gyrus cinguli",
        "de": "Gürtelwindung",
        "en": "cingulate gyrus",
        "parts": [
          2
        ],
        "fma": [
          "FMA72717",
          "FMA72718"
        ]
      },
      {
        "la": "cerebellum",
        "de": "Kleinhirn",
        "en": "cerebellum",
        "parts": [
          6
        ],
        "fma": [
          "FMA67944"
        ]
      },
      {
        "la": "pons",
        "de": "Brücke",
        "en": "pons",
        "parts": [
          5
        ],
        "fma": [
          "FMA67943"
        ]
      },
      {
        "la": "medulla oblongata",
        "de": "Verlängertes Mark",
        "en": "medulla oblongata",
        "parts": [
          4
        ],
        "fma": [
          "FMA62004"
        ]
      },
      {
        "la": "mesencephalon",
        "de": "Mittelhirn",
        "en": "midbrain",
        "parts": [
          1
        ],
        "fma": [
          "FMA61993"
        ]
      }
    ],
    "contextFma": [
      "FMA242180",
      "FMA242182",
      "FMA67944",
      "FMA79876"
    ]
  },
  "columna": {
    "key": "columna",
    "title": "Columna vertebralis",
    "de": "Wirbelsäule",
    "size": [
      0.16558,
      1.0,
      0.17331
    ],
    "posBytes": 268676,
    "parts": [
      {
        "v": [
          0,
          234
        ],
        "i": [
          0,
          1200
        ],
        "w": 0,
        "t": [
          15
        ],
        "c": [
          0.0002,
          0.4744,
          0.0041
        ]
      },
      {
        "v": [
          234,
          5745
        ],
        "i": [
          2400,
          30780
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          0.0005,
          0.1181,
          -0.0236
        ]
      },
      {
        "v": [
          5979,
          744
        ],
        "i": [
          63960,
          3990
        ],
        "w": 0,
        "t": [
          7,
          8
        ],
        "c": [
          -0.0005,
          -0.0846,
          0.0021
        ]
      },
      {
        "v": [
          6723,
          785
        ],
        "i": [
          71940,
          4278
        ],
        "w": 0,
        "t": [
          9,
          12
        ],
        "c": [
          0.0009,
          -0.1296,
          0.013
        ]
      },
      {
        "v": [
          7508,
          486
        ],
        "i": [
          80496,
          2445
        ],
        "w": 0,
        "t": [
          5,
          8
        ],
        "c": [
          -0.0009,
          0.3142,
          0.0081
        ]
      },
      {
        "v": [
          7994,
          1787
        ],
        "i": [
          85388,
          9684
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          -0.0003,
          -0.2094,
          0.0175
        ]
      },
      {
        "v": [
          9781,
          630
        ],
        "i": [
          104756,
          2922
        ],
        "w": 0,
        "t": [
          2,
          4
        ],
        "c": [
          0.0011,
          0.416,
          0.0182
        ]
      },
      {
        "v": [
          10411,
          856
        ],
        "i": [
          110600,
          4710
        ],
        "w": 0,
        "t": [
          10,
          12
        ],
        "c": [
          0.0003,
          -0.2084,
          0.0207
        ]
      },
      {
        "v": [
          11267,
          2081
        ],
        "i": [
          120020,
          10050
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          0.0008,
          0.3757,
          0.0241
        ]
      },
      {
        "v": [
          13348,
          998
        ],
        "i": [
          140120,
          5601
        ],
        "w": 0,
        "t": [
          11,
          12
        ],
        "c": [
          -0.0001,
          -0.2884,
          0.0025
        ]
      },
      {
        "v": [
          14346,
          625
        ],
        "i": [
          151324,
          3237
        ],
        "w": 0,
        "t": [
          6,
          8
        ],
        "c": [
          -0.0004,
          0.1534,
          -0.0385
        ]
      },
      {
        "v": [
          14971,
          606
        ],
        "i": [
          157800,
          2619
        ],
        "w": 0,
        "t": [
          3,
          4
        ],
        "c": [
          0.0001,
          0.3376,
          0.0156
        ]
      },
      {
        "v": [
          15577,
          668
        ],
        "i": [
          163040,
          3012
        ],
        "w": 0,
        "t": [
          0,
          4
        ],
        "c": [
          -0.0005,
          0.4679,
          0.0197
        ]
      },
      {
        "v": [
          16245,
          718
        ],
        "i": [
          169064,
          3294
        ],
        "w": 0,
        "t": [
          1,
          4
        ],
        "c": [
          0.0007,
          0.4412,
          0.019
        ]
      },
      {
        "v": [
          16963,
          25330
        ],
        "i": [
          175652,
          77985
        ],
        "w": 0,
        "t": [
          14
        ],
        "c": [
          -0.0,
          -0.0091,
          0.03
        ]
      },
      {
        "v": [
          42293,
          2486
        ],
        "i": [
          331624,
          14289
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          0.0006,
          -0.3766,
          -0.035
        ]
      }
    ],
    "terms": [
      {
        "la": "atlas",
        "de": "1. Halswirbel (C1)",
        "en": "atlas",
        "parts": [
          12
        ],
        "fma": [
          "FMA12519"
        ]
      },
      {
        "la": "axis",
        "de": "2. Halswirbel (C2)",
        "en": "axis",
        "parts": [
          13
        ],
        "fma": [
          "FMA12520"
        ]
      },
      {
        "la": "vertebra cervicalis tertia",
        "de": "3. Halswirbel (C3)",
        "en": "third cervical vertebra",
        "parts": [
          6
        ],
        "fma": [
          "FMA12521"
        ]
      },
      {
        "la": "vertebra prominens",
        "de": "7. Halswirbel (C7)",
        "en": "seventh cervical vertebra",
        "parts": [
          11
        ],
        "fma": [
          "FMA12525"
        ]
      },
      {
        "la": "vertebrae cervicales",
        "de": "Halswirbelsäule (C1-C7)",
        "en": "cervical vertebrae",
        "parts": [
          6,
          8,
          11,
          12,
          13
        ],
        "fma": [
          "FMA72063"
        ]
      },
      {
        "la": "vertebra thoracica prima",
        "de": "1. Brustwirbel (Th1)",
        "en": "first thoracic vertebra",
        "parts": [
          4
        ],
        "fma": [
          "FMA9165"
        ]
      },
      {
        "la": "vertebra thoracica sexta",
        "de": "6. Brustwirbel (Th6)",
        "en": "sixth thoracic vertebra",
        "parts": [
          10
        ],
        "fma": [
          "FMA9945"
        ]
      },
      {
        "la": "vertebra thoracica duodecima",
        "de": "12. Brustwirbel (Th12)",
        "en": "twelfth thoracic vertebra",
        "parts": [
          2
        ],
        "fma": [
          "FMA10081"
        ]
      },
      {
        "la": "vertebrae thoracicae",
        "de": "Brustwirbelsäule (Th1-Th12)",
        "en": "thoracic vertebrae",
        "parts": [
          1,
          2,
          4,
          10
        ],
        "fma": [
          "FMA72064"
        ]
      },
      {
        "la": "vertebra lumbalis prima",
        "de": "1. Lendenwirbel (L1)",
        "en": "first lumbar vertebra",
        "parts": [
          3
        ],
        "fma": [
          "FMA13072"
        ]
      },
      {
        "la": "vertebra lumbalis tertia",
        "de": "3. Lendenwirbel (L3)",
        "en": "third lumbar vertebra",
        "parts": [
          7
        ],
        "fma": [
          "FMA13074"
        ]
      },
      {
        "la": "vertebra lumbalis quinta",
        "de": "5. Lendenwirbel (L5)",
        "en": "fifth lumbar vertebra",
        "parts": [
          9
        ],
        "fma": [
          "FMA13076"
        ]
      },
      {
        "la": "vertebrae lumbales",
        "de": "Lendenwirbelsäule (L1-L5)",
        "en": "lumbar vertebrae",
        "parts": [
          3,
          5,
          7,
          9
        ],
        "fma": [
          "FMA72065"
        ]
      },
      {
        "la": "os sacrum",
        "de": "Kreuzbein",
        "en": "sacrum",
        "parts": [
          15
        ],
        "fma": [
          "FMA16202"
        ]
      },
      {
        "la": "discus intervertebralis",
        "de": "Bandscheiben (Zwischenwirbelscheiben)",
        "en": "intervertebral disks",
        "parts": [
          14
        ],
        "fma": [
          "FMA25058",
          "FMA13896",
          "FMA13897",
          "FMA13898",
          "FMA13899",
          "FMA13900",
          "FMA10458",
          "FMA13495",
          "FMA13500",
          "FMA13501",
          "FMA13502",
          "FMA13503",
          "FMA13504",
          "FMA13505",
          "FMA13506",
          "FMA13507",
          "FMA13508",
          "FMA10446",
          "FMA16033",
          "FMA16034",
          "FMA16035",
          "FMA16036",
          "FMA16037"
        ]
      },
      {
        "la": "medulla spinalis",
        "de": "Rückenmark",
        "en": "spinal cord",
        "parts": [
          0
        ],
        "fma": [
          "FMA7647"
        ]
      }
    ],
    "contextFma": [
      "FMA13478",
      "FMA7647",
      "FMA16202"
    ]
  },
  "membra": {
    "key": "membra",
    "title": "Membra",
    "de": "Extremitäten",
    "size": [
      0.45441,
      1.0,
      0.17062
    ],
    "posBytes": 211164,
    "parts": [
      {
        "v": [
          0,
          1112
        ],
        "i": [
          0,
          6336
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          0.0004,
          0.1419,
          -0.0298
        ]
      },
      {
        "v": [
          1112,
          8848
        ],
        "i": [
          12672,
          45072
        ],
        "w": 0,
        "t": [],
        "c": [
          -0.0005,
          -0.1602,
          0.0083
        ]
      },
      {
        "v": [
          9960,
          529
        ],
        "i": [
          102816,
          3126
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          -0.0015,
          0.486,
          -0.0085
        ]
      },
      {
        "v": [
          10489,
          1533
        ],
        "i": [
          109068,
          8283
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          -0.004,
          0.0826,
          0.0114
        ]
      },
      {
        "v": [
          12022,
          2113
        ],
        "i": [
          125636,
          11274
        ],
        "w": 0,
        "t": [
          15
        ],
        "c": [
          -0.0046,
          -0.4834,
          0.0207
        ]
      },
      {
        "v": [
          14135,
          630
        ],
        "i": [
          148184,
          3435
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          -0.0025,
          -0.4772,
          -0.0348
        ]
      },
      {
        "v": [
          14765,
          1500
        ],
        "i": [
          155056,
          7422
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          -0.0031,
          0.1071,
          0.0055
        ]
      },
      {
        "v": [
          16265,
          1429
        ],
        "i": [
          169900,
          8493
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          -0.0013,
          -0.0242,
          -0.026
        ]
      },
      {
        "v": [
          17694,
          526
        ],
        "i": [
          186888,
          3054
        ],
        "w": 0,
        "t": [
          11
        ],
        "c": [
          -0.0032,
          -0.3307,
          -0.0371
        ]
      },
      {
        "v": [
          18220,
          1894
        ],
        "i": [
          192996,
          10281
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          -0.0121,
          0.3852,
          -0.0286
        ]
      },
      {
        "v": [
          20114,
          225
        ],
        "i": [
          213560,
          1197
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          -0.0023,
          -0.1831,
          -0.0019
        ]
      },
      {
        "v": [
          20339,
          334
        ],
        "i": [
          215956,
          1758
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          -0.0082,
          0.1894,
          -0.0136
        ]
      },
      {
        "v": [
          20673,
          12210
        ],
        "i": [
          219472,
          73170
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          -0.0075,
          0.4621,
          -0.0491
        ]
      },
      {
        "v": [
          32883,
          691
        ],
        "i": [
          365812,
          3687
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          -0.0034,
          -0.4618,
          -0.0245
        ]
      },
      {
        "v": [
          33574,
          771
        ],
        "i": [
          373188,
          4521
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          -0.0013,
          -0.2955,
          -0.0243
        ]
      },
      {
        "v": [
          34345,
          442
        ],
        "i": [
          382232,
          2235
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          -0.0108,
          0.2213,
          -0.0235
        ]
      },
      {
        "v": [
          34787,
          407
        ],
        "i": [
          386704,
          1962
        ],
        "w": 0,
        "t": [
          14
        ],
        "c": [
          -0.0021,
          -0.4639,
          -0.0051
        ]
      }
    ],
    "terms": [
      {
        "la": "clavicula",
        "de": "Schlüsselbein",
        "en": "clavicle",
        "parts": [
          2
        ],
        "fma": [
          "FMA13322",
          "FMA13323"
        ]
      },
      {
        "la": "scapula",
        "de": "Schulterblatt",
        "en": "scapula",
        "parts": [
          12
        ],
        "fma": [
          "FMA13395",
          "FMA13396"
        ]
      },
      {
        "la": "humerus",
        "de": "Oberarmknochen",
        "en": "humerus",
        "parts": [
          9
        ],
        "fma": [
          "FMA23130",
          "FMA23131"
        ]
      },
      {
        "la": "radius",
        "de": "Speiche",
        "en": "radius",
        "parts": [
          11
        ],
        "fma": [
          "FMA23464",
          "FMA23465"
        ]
      },
      {
        "la": "ulna",
        "de": "Elle",
        "en": "ulna",
        "parts": [
          15
        ],
        "fma": [
          "FMA23467",
          "FMA23468"
        ]
      },
      {
        "la": "ossa carpi",
        "de": "Handwurzelknochen",
        "en": "carpal bones",
        "parts": [
          6
        ],
        "fma": [
          "FMA24435",
          "FMA24436",
          "FMA24437",
          "FMA24438",
          "FMA24439",
          "FMA24440",
          "FMA24441",
          "FMA24442",
          "FMA24443",
          "FMA24444",
          "FMA23725",
          "FMA24445",
          "FMA24446",
          "FMA24447",
          "FMA24448",
          "FMA24449"
        ]
      },
      {
        "la": "ossa metacarpi",
        "de": "Mittelhandknochen",
        "en": "metacarpal bones",
        "parts": [
          3
        ],
        "fma": [
          "FMA24464",
          "FMA24465",
          "FMA24466",
          "FMA24467",
          "FMA24468",
          "FMA24469",
          "FMA24470",
          "FMA24471",
          "FMA24472",
          "FMA24473"
        ]
      },
      {
        "la": "os coxae",
        "de": "Hüftbein",
        "en": "hip bone",
        "parts": [
          0
        ],
        "fma": [
          "FMA16586",
          "FMA16587"
        ]
      },
      {
        "la": "femur",
        "de": "Oberschenkelknochen",
        "en": "femur",
        "parts": [
          7
        ],
        "fma": [
          "FMA24474",
          "FMA24475"
        ]
      },
      {
        "la": "patella",
        "de": "Kniescheibe",
        "en": "patella",
        "parts": [
          10
        ],
        "fma": [
          "FMA24486",
          "FMA24487"
        ]
      },
      {
        "la": "tibia",
        "de": "Schienbein",
        "en": "tibia",
        "parts": [
          14
        ],
        "fma": [
          "FMA24477",
          "FMA24478"
        ]
      },
      {
        "la": "fibula",
        "de": "Wadenbein",
        "en": "fibula",
        "parts": [
          8
        ],
        "fma": [
          "FMA24480",
          "FMA24481"
        ]
      },
      {
        "la": "talus",
        "de": "Sprungbein",
        "en": "talus",
        "parts": [
          13
        ],
        "fma": [
          "FMA24482",
          "FMA24483"
        ]
      },
      {
        "la": "calcaneus",
        "de": "Fersenbein",
        "en": "calcaneus",
        "parts": [
          5
        ],
        "fma": [
          "FMA24497",
          "FMA24498"
        ]
      },
      {
        "la": "os naviculare",
        "de": "Kahnbein des Fußes",
        "en": "navicular bone of foot",
        "parts": [
          16
        ],
        "fma": [
          "FMA24500",
          "FMA24501"
        ]
      },
      {
        "la": "ossa metatarsi",
        "de": "Mittelfußknochen",
        "en": "metatarsal bones",
        "parts": [
          4
        ],
        "fma": [
          "FMA24507",
          "FMA24508",
          "FMA24509",
          "FMA24510",
          "FMA24511",
          "FMA24512",
          "FMA24513",
          "FMA24514",
          "FMA24515",
          "FMA24516"
        ]
      }
    ],
    "contextFma": [
      "FMA24163",
      "FMA24164",
      "FMA16581",
      "FMA23130",
      "FMA23131",
      "FMA23464",
      "FMA23465",
      "FMA23467",
      "FMA23468",
      "FMA9713",
      "FMA9714",
      "FMA24474",
      "FMA24475",
      "FMA24486",
      "FMA24487",
      "FMA24477",
      "FMA24478",
      "FMA24480",
      "FMA24481",
      "FMA11343",
      "FMA11344"
    ]
  },
  "vasa": {
    "key": "vasa",
    "title": "Vasa",
    "de": "Gefäße",
    "size": [
      0.16977,
      1.0,
      0.1081
    ],
    "posBytes": 223260,
    "parts": [
      {
        "v": [
          0,
          3738
        ],
        "i": [
          0,
          19080
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.0036,
          0.4624,
          -0.0019
        ]
      },
      {
        "v": [
          3738,
          3165
        ],
        "i": [
          38160,
          14655
        ],
        "w": 0,
        "t": [
          11
        ],
        "c": [
          -0.0129,
          0.1416,
          0.0101
        ]
      },
      {
        "v": [
          6903,
          577
        ],
        "i": [
          67472,
          3246
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          0.0109,
          0.2908,
          -0.0243
        ]
      },
      {
        "v": [
          7480,
          578
        ],
        "i": [
          73964,
          3213
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          0.005,
          0.1714,
          0.0007
        ]
      },
      {
        "v": [
          8058,
          1207
        ],
        "i": [
          80392,
          6987
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          -0.0117,
          0.3414,
          0.0115
        ]
      },
      {
        "v": [
          9265,
          1577
        ],
        "i": [
          94368,
          7254
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          0.0019,
          0.1742,
          -0.0097
        ]
      },
      {
        "v": [
          10842,
          1799
        ],
        "i": [
          108876,
          10431
        ],
        "w": 0,
        "t": [
          15
        ],
        "c": [
          -0.0015,
          -0.4114,
          0.0183
        ]
      },
      {
        "v": [
          12641,
          5467
        ],
        "i": [
          129740,
          31668
        ],
        "w": 0,
        "t": [
          17
        ],
        "c": [
          -0.0019,
          -0.0653,
          0.0082
        ]
      },
      {
        "v": [
          18108,
          2387
        ],
        "i": [
          193076,
          9144
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          0.0374,
          0.1985,
          -0.0041
        ]
      },
      {
        "v": [
          20495,
          7929
        ],
        "i": [
          211364,
          41739
        ],
        "w": 0,
        "t": [],
        "c": [
          0.0014,
          0.2885,
          -0.0143
        ]
      },
      {
        "v": [
          28424,
          1074
        ],
        "i": [
          294844,
          6408
        ],
        "w": 0,
        "t": [
          14
        ],
        "c": [
          -0.0078,
          0.211,
          0.0166
        ]
      },
      {
        "v": [
          29498,
          220
        ],
        "i": [
          307660,
          1197
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          0.009,
          0.3307,
          -0.0084
        ]
      },
      {
        "v": [
          29718,
          229
        ],
        "i": [
          310056,
          1188
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          0.0064,
          0.31,
          0.0062
        ]
      },
      {
        "v": [
          29947,
          4321
        ],
        "i": [
          312432,
          25914
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          -0.0069,
          0.2718,
          -0.0214
        ]
      },
      {
        "v": [
          34268,
          133
        ],
        "i": [
          364260,
          714
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          0.004,
          0.2015,
          0.0033
        ]
      },
      {
        "v": [
          34401,
          829
        ],
        "i": [
          365688,
          4371
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          -0.0076,
          0.1883,
          0.0026
        ]
      },
      {
        "v": [
          35230,
          1539
        ],
        "i": [
          374432,
          7029
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          0.0167,
          0.1213,
          0.0021
        ]
      },
      {
        "v": [
          36769,
          231
        ],
        "i": [
          388492,
          1200
        ],
        "w": 0,
        "t": [
          16
        ],
        "c": [
          -0.0043,
          0.1105,
          -0.0043
        ]
      },
      {
        "v": [
          37000,
          210
        ],
        "i": [
          390892,
          1197
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          -0.0088,
          0.3282,
          0.0021
        ]
      }
    ],
    "terms": [
      {
        "la": "aorta ascendens",
        "de": "Aufsteigende Aorta",
        "en": "ascending aorta",
        "parts": [
          12
        ],
        "fma": [
          "FMA3736"
        ]
      },
      {
        "la": "arcus aortae",
        "de": "Aortenbogen",
        "en": "arch of aorta",
        "parts": [
          11
        ],
        "fma": [
          "FMA3768"
        ]
      },
      {
        "la": "aorta thoracica",
        "de": "Brustaorta",
        "en": "descending thoracic aorta",
        "parts": [
          2
        ],
        "fma": [
          "FMA87217"
        ]
      },
      {
        "la": "aorta abdominalis",
        "de": "Bauchaorta",
        "en": "abdominal aorta",
        "parts": [
          3
        ],
        "fma": [
          "FMA3789"
        ]
      },
      {
        "la": "vena cava superior",
        "de": "Obere Hohlvene",
        "en": "superior vena cava",
        "parts": [
          18
        ],
        "fma": [
          "FMA4720"
        ]
      },
      {
        "la": "vena cava inferior",
        "de": "Untere Hohlvene",
        "en": "inferior vena cava",
        "parts": [
          15
        ],
        "fma": [
          "FMA10951"
        ]
      },
      {
        "la": "vena brachiocephalica",
        "de": "Vena brachiocephalica",
        "en": "brachiocephalic vein",
        "parts": [
          4
        ],
        "fma": [
          "FMA4751",
          "FMA4761"
        ]
      },
      {
        "la": "arteria carotis communis",
        "de": "Gemeinsame Halsschlagader",
        "en": "common carotid artery",
        "parts": [
          0
        ],
        "fma": [
          "FMA3941",
          "FMA4058"
        ]
      },
      {
        "la": "vena azygos",
        "de": "Vena azygos",
        "en": "azygos vein",
        "parts": [
          13
        ],
        "fma": [
          "FMA4838"
        ]
      },
      {
        "la": "truncus coeliacus",
        "de": "Truncus coeliacus",
        "en": "celiac trunk",
        "parts": [
          14
        ],
        "fma": [
          "FMA14812"
        ]
      },
      {
        "la": "arteria splenica",
        "de": "Milzarterie",
        "en": "splenic artery",
        "parts": [
          8
        ],
        "fma": [
          "FMA14773"
        ]
      },
      {
        "la": "arteria mesenterica superior",
        "de": "Obere Eingeweidearterie",
        "en": "superior mesenteric artery",
        "parts": [
          1
        ],
        "fma": [
          "FMA14749"
        ]
      },
      {
        "la": "arteria mesenterica inferior",
        "de": "Untere Eingeweidearterie",
        "en": "inferior mesenteric artery",
        "parts": [
          16
        ],
        "fma": [
          "FMA14750"
        ]
      },
      {
        "la": "arteria renalis",
        "de": "Nierenarterie",
        "en": "renal artery",
        "parts": [
          5
        ],
        "fma": [
          "FMA14752",
          "FMA14753"
        ]
      },
      {
        "la": "vena portae hepatis",
        "de": "Pfortader",
        "en": "hepatic portal vein",
        "parts": [
          10
        ],
        "fma": [
          "FMA71904",
          "FMA82695",
          "FMA82697"
        ]
      },
      {
        "la": "arteria iliaca communis",
        "de": "Gemeinsame Beckenarterie",
        "en": "common iliac artery",
        "parts": [
          6
        ],
        "fma": [
          "FMA14764"
        ]
      },
      {
        "la": "vena iliaca communis",
        "de": "Gemeinsame Beckenvene",
        "en": "common iliac vein",
        "parts": [
          17
        ],
        "fma": [
          "FMA21387",
          "FMA21388"
        ]
      },
      {
        "la": "arteria femoralis",
        "de": "Oberschenkelarterie",
        "en": "femoral artery",
        "parts": [
          7
        ],
        "fma": [
          "FMA70249",
          "FMA70250"
        ]
      }
    ],
    "contextFma": [
      "FMA3734",
      "FMA4720",
      "FMA10951",
      "FMA8612",
      "FMA49911",
      "FMA49913",
      "FMA49914",
      "FMA49916",
      "FMA4751",
      "FMA4761",
      "FMA3941",
      "FMA4058",
      "FMA4838",
      "FMA14812",
      "FMA14749",
      "FMA14750",
      "FMA14752",
      "FMA14753",
      "FMA14773",
      "FMA71904",
      "FMA14764",
      "FMA21387",
      "FMA21388",
      "FMA70249",
      "FMA70250"
    ]
  },
  "corpus": {
    "key": "corpus",
    "title": "Corpus humanum",
    "de": "Ganzkörper (Skelett & Muskulatur)",
    "size": [
      0.33516,
      1.0,
      0.15198
    ],
    "posBytes": 444036,
    "parts": [
      {
        "v": [
          0,
          35880
        ],
        "i": [
          0,
          109710
        ],
        "w": 0,
        "t": [],
        "c": [
          -0.0016,
          0.276,
          -0.0009
        ]
      },
      {
        "v": [
          35880,
          548
        ],
        "i": [
          219420,
          2235
        ],
        "w": 0,
        "t": [
          21
        ],
        "c": [
          0.0009,
          -0.2731,
          -0.0263
        ]
      },
      {
        "v": [
          36428,
          572
        ],
        "i": [
          223892,
          2217
        ],
        "w": 0,
        "t": [
          18
        ],
        "c": [
          -0.0002,
          -0.1842,
          -0.0234
        ]
      },
      {
        "v": [
          37000,
          789
        ],
        "i": [
          228328,
          2490
        ],
        "w": 0,
        "t": [
          19
        ],
        "c": [
          0.0007,
          -0.138,
          -0.012
        ]
      },
      {
        "v": [
          37789,
          686
        ],
        "i": [
          233308,
          1620
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          -0.0009,
          0.0048,
          -0.0404
        ]
      },
      {
        "v": [
          38475,
          491
        ],
        "i": [
          236548,
          1635
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          0.0012,
          0.0446,
          -0.0271
        ]
      },
      {
        "v": [
          38966,
          862
        ],
        "i": [
          239820,
          1674
        ],
        "w": 0,
        "t": [
          11
        ],
        "c": [
          -0.0002,
          0.0444,
          -0.0169
        ]
      },
      {
        "v": [
          39828,
          991
        ],
        "i": [
          243168,
          3216
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          0.0002,
          0.1094,
          -0.0117
        ]
      },
      {
        "v": [
          40819,
          430
        ],
        "i": [
          249600,
          1842
        ],
        "w": 0,
        "t": [
          15
        ],
        "c": [
          0.0004,
          -0.1029,
          0.006
        ]
      },
      {
        "v": [
          41249,
          728
        ],
        "i": [
          253284,
          1995
        ],
        "w": 0,
        "t": [
          14
        ],
        "c": [
          0.0001,
          -0.0847,
          0.0107
        ]
      },
      {
        "v": [
          41977,
          409
        ],
        "i": [
          257276,
          1668
        ],
        "w": 0,
        "t": [
          22
        ],
        "c": [
          0.001,
          -0.3217,
          -0.0265
        ]
      },
      {
        "v": [
          42386,
          516
        ],
        "i": [
          260612,
          1635
        ],
        "w": 0,
        "t": [
          20
        ],
        "c": [
          0.0004,
          -0.4145,
          0.007
        ]
      },
      {
        "v": [
          42902,
          504
        ],
        "i": [
          263884,
          2367
        ],
        "w": 0,
        "t": [
          16
        ],
        "c": [
          0.0028,
          -0.1664,
          0.0005
        ]
      },
      {
        "v": [
          43406,
          447
        ],
        "i": [
          268620,
          1815
        ],
        "w": 0,
        "t": [
          17
        ],
        "c": [
          -0.0001,
          -0.1422,
          0.0053
        ]
      },
      {
        "v": [
          43853,
          2009
        ],
        "i": [
          272252,
          5232
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          -0.0009,
          0.2626,
          0.0351
        ]
      },
      {
        "v": [
          45862,
          9906
        ],
        "i": [
          282716,
          36270
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          -0.0001,
          0.1192,
          0.0411
        ]
      },
      {
        "v": [
          55768,
          2005
        ],
        "i": [
          355256,
          5775
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          0.0006,
          0.2655,
          0.0269
        ]
      },
      {
        "v": [
          57773,
          4356
        ],
        "i": [
          366808,
          15963
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          0.0002,
          0.262,
          -0.0211
        ]
      },
      {
        "v": [
          62129,
          2480
        ],
        "i": [
          398736,
          4473
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          0.0006,
          0.309,
          -0.0213
        ]
      },
      {
        "v": [
          64609,
          950
        ],
        "i": [
          407684,
          3516
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.003,
          0.2129,
          -0.0323
        ]
      },
      {
        "v": [
          65559,
          1061
        ],
        "i": [
          414716,
          2928
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          0.0001,
          0.2219,
          -0.0077
        ]
      },
      {
        "v": [
          66620,
          1240
        ],
        "i": [
          420572,
          5043
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          -0.0034,
          0.1001,
          -0.0063
        ]
      },
      {
        "v": [
          67860,
          5006
        ],
        "i": [
          430660,
          15324
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          0.0001,
          0.3162,
          -0.0496
        ]
      },
      {
        "v": [
          72866,
          1140
        ],
        "i": [
          461308,
          3360
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          -0.0044,
          0.3707,
          -0.0058
        ]
      }
    ],
    "terms": [
      {
        "la": "musculus sternocleidomastoideus",
        "de": "Kopfwender",
        "en": "sternocleidomastoid",
        "parts": [
          23
        ],
        "fma": [
          "FMA13407"
        ]
      },
      {
        "la": "musculus trapezius",
        "de": "Kapuzenmuskel",
        "en": "trapezius",
        "parts": [
          22
        ],
        "fma": [
          "FMA32555",
          "FMA32556",
          "FMA32557"
        ]
      },
      {
        "la": "musculus deltoideus",
        "de": "Deltamuskel",
        "en": "deltoid",
        "parts": [
          18
        ],
        "fma": [
          "FMA34676"
        ]
      },
      {
        "la": "musculus pectoralis major",
        "de": "Großer Brustmuskel",
        "en": "pectoralis major",
        "parts": [
          14
        ],
        "fma": [
          "FMA34686"
        ]
      },
      {
        "la": "musculus pectoralis minor",
        "de": "Kleiner Brustmuskel",
        "en": "pectoralis minor",
        "parts": [
          16
        ],
        "fma": [
          "FMA13109"
        ]
      },
      {
        "la": "musculus serratus anterior",
        "de": "Vorderer Sägemuskel",
        "en": "serratus anterior",
        "parts": [
          17
        ],
        "fma": [
          "FMA13397"
        ]
      },
      {
        "la": "musculus biceps brachii",
        "de": "Zweiköpfiger Armmuskel",
        "en": "biceps brachii",
        "parts": [
          20
        ],
        "fma": [
          "FMA37682",
          "FMA37683"
        ]
      },
      {
        "la": "musculus triceps brachii",
        "de": "Dreiköpfiger Armmuskel",
        "en": "triceps brachii",
        "parts": [
          19
        ],
        "fma": [
          "FMA37692",
          "FMA37693",
          "FMA37694"
        ]
      },
      {
        "la": "musculus brachioradialis",
        "de": "Oberarmspeichenmuskel",
        "en": "brachioradialis",
        "parts": [
          21
        ],
        "fma": [
          "FMA38485"
        ]
      },
      {
        "la": "musculus obliquus externus abdominis",
        "de": "Äußerer schräger Bauchmuskel",
        "en": "external oblique",
        "parts": [
          15
        ],
        "fma": [
          "FMA13335"
        ]
      },
      {
        "la": "musculus psoas major",
        "de": "Großer Lendenmuskel",
        "en": "psoas major",
        "parts": [
          7
        ],
        "fma": [
          "FMA18060"
        ]
      },
      {
        "la": "musculus iliacus",
        "de": "Darmbeinmuskel",
        "en": "iliacus",
        "parts": [
          6
        ],
        "fma": [
          "FMA22310"
        ]
      },
      {
        "la": "musculus gluteus maximus",
        "de": "Großer Gesäßmuskel",
        "en": "gluteus maximus",
        "parts": [
          4
        ],
        "fma": [
          "FMA22314"
        ]
      },
      {
        "la": "musculus gluteus medius",
        "de": "Mittlerer Gesäßmuskel",
        "en": "gluteus medius",
        "parts": [
          5
        ],
        "fma": [
          "FMA22315"
        ]
      },
      {
        "la": "musculus sartorius",
        "de": "Schneidermuskel",
        "en": "sartorius",
        "parts": [
          9
        ],
        "fma": [
          "FMA22353"
        ]
      },
      {
        "la": "musculus rectus femoris",
        "de": "Gerader Schenkelmuskel",
        "en": "rectus femoris",
        "parts": [
          8
        ],
        "fma": [
          "FMA22430"
        ]
      },
      {
        "la": "musculus vastus lateralis",
        "de": "Äußerer Schenkelmuskel",
        "en": "vastus lateralis",
        "parts": [
          12
        ],
        "fma": [
          "FMA22431"
        ]
      },
      {
        "la": "musculus vastus medialis",
        "de": "Innerer Schenkelmuskel",
        "en": "vastus medialis",
        "parts": [
          13
        ],
        "fma": [
          "FMA22432"
        ]
      },
      {
        "la": "musculus biceps femoris",
        "de": "Zweiköpfiger Oberschenkelmuskel",
        "en": "biceps femoris",
        "parts": [
          2
        ],
        "fma": [
          "FMA45887",
          "FMA45890"
        ]
      },
      {
        "la": "musculus adductor magnus",
        "de": "Großer Adduktor",
        "en": "adductor magnus",
        "parts": [
          3
        ],
        "fma": [
          "FMA22443"
        ]
      },
      {
        "la": "musculus tibialis anterior",
        "de": "Vorderer Schienbeinmuskel",
        "en": "tibialis anterior",
        "parts": [
          11
        ],
        "fma": [
          "FMA22532"
        ]
      },
      {
        "la": "musculus gastrocnemius",
        "de": "Zwillingswadenmuskel",
        "en": "gastrocnemius",
        "parts": [
          1
        ],
        "fma": [
          "FMA45950"
        ]
      },
      {
        "la": "musculus soleus",
        "de": "Schollenmuskel",
        "en": "soleus",
        "parts": [
          10
        ],
        "fma": [
          "FMA22542"
        ]
      }
    ],
    "contextFma": [
      "FMA46565",
      "FMA7480",
      "FMA13478",
      "FMA16581",
      "FMA23130",
      "FMA23131",
      "FMA23464",
      "FMA23465",
      "FMA23467",
      "FMA23468",
      "FMA24474",
      "FMA24475",
      "FMA24477",
      "FMA24478",
      "FMA24480",
      "FMA24481"
    ]
  },
  "viscera": {
    "key": "viscera",
    "title": "Viscera",
    "de": "Innere Organe (Ganzkörper)",
    "size": [
      0.3967,
      1.0,
      0.30296
    ],
    "posBytes": 299660,
    "parts": [
      {
        "v": [
          0,
          2197
        ],
        "i": [
          0,
          5709
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          -0.0021,
          -0.0976,
          0.0295
        ]
      },
      {
        "v": [
          2197,
          8808
        ],
        "i": [
          11420,
          43074
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          -0.0513,
          -0.0025,
          0.0427
        ]
      },
      {
        "v": [
          11005,
          291
        ],
        "i": [
          97568,
          1680
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          -0.0002,
          0.3099,
          -0.0122
        ]
      },
      {
        "v": [
          11296,
          206
        ],
        "i": [
          100928,
          1200
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          0.1202,
          -0.0455,
          -0.0157
        ]
      },
      {
        "v": [
          11502,
          222
        ],
        "i": [
          103328,
          1194
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          0.0067,
          0.1671,
          -0.0159
        ]
      },
      {
        "v": [
          11724,
          202
        ],
        "i": [
          105716,
          1200
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          0.0506,
          -0.0275,
          0.0528
        ]
      },
      {
        "v": [
          11926,
          213
        ],
        "i": [
          108116,
          1200
        ],
        "w": 0,
        "t": [
          14
        ],
        "c": [
          -0.1267,
          -0.2076,
          0.0178
        ]
      },
      {
        "v": [
          12139,
          332
        ],
        "i": [
          110516,
          1878
        ],
        "w": 0,
        "t": [
          16
        ],
        "c": [
          0.1019,
          -0.2483,
          0.0075
        ]
      },
      {
        "v": [
          12471,
          213
        ],
        "i": [
          114272,
          1200
        ],
        "w": 0,
        "t": [
          17
        ],
        "c": [
          0.0028,
          -0.4126,
          -0.0873
        ]
      },
      {
        "v": [
          12684,
          211
        ],
        "i": [
          116672,
          1200
        ],
        "w": 0,
        "t": [
          15
        ],
        "c": [
          0.0099,
          -0.1235,
          0.0746
        ]
      },
      {
        "v": [
          12895,
          211
        ],
        "i": [
          119072,
          1200
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          -0.0256,
          -0.12,
          0.0388
        ]
      },
      {
        "v": [
          13106,
          156
        ],
        "i": [
          121472,
          864
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          -0.0933,
          -0.3009,
          0.0272
        ]
      },
      {
        "v": [
          13262,
          206
        ],
        "i": [
          123200,
          1197
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          0.0003,
          0.4006,
          -0.0008
        ]
      },
      {
        "v": [
          13468,
          202
        ],
        "i": [
          125596,
          1200
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.0639,
          -0.0644,
          0.0708
        ]
      },
      {
        "v": [
          13670,
          356
        ],
        "i": [
          127996,
          2112
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          0.0142,
          -0.0503,
          -0.0322
        ]
      },
      {
        "v": [
          14026,
          4160
        ],
        "i": [
          132220,
          23094
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          -0.0028,
          -0.0067,
          0.0045
        ]
      },
      {
        "v": [
          18186,
          202
        ],
        "i": [
          178408,
          1197
        ],
        "w": 0,
        "t": [
          11
        ],
        "c": [
          0.0796,
          -0.1091,
          -0.0303
        ]
      },
      {
        "v": [
          18388,
          202
        ],
        "i": [
          180804,
          1200
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          -0.0732,
          -0.1324,
          -0.015
        ]
      },
      {
        "v": [
          18590,
          127
        ],
        "i": [
          183204,
          678
        ],
        "w": 0,
        "t": [
          18
        ],
        "c": [
          0.0032,
          -0.4145,
          -0.0234
        ]
      },
      {
        "v": [
          18717,
          31226
        ],
        "i": [
          184560,
          108891
        ],
        "w": 0,
        "t": [],
        "c": [
          -0.0019,
          0.0386,
          -0.0322
        ]
      }
    ],
    "terms": [
      {
        "la": "cartilago thyroidea",
        "de": "Schildknorpel (Kehlkopf)",
        "en": "thyroid cartilage",
        "parts": [
          12
        ],
        "fma": [
          "FMA55099"
        ]
      },
      {
        "la": "trachea",
        "de": "Luftröhre",
        "en": "trachea",
        "parts": [
          2
        ],
        "fma": [
          "FMA7394"
        ]
      },
      {
        "la": "oesophagus",
        "de": "Speiseröhre",
        "en": "esophagus",
        "parts": [
          4
        ],
        "fma": [
          "FMA7131"
        ]
      },
      {
        "la": "diaphragma",
        "de": "Zwerchfell",
        "en": "diaphragm",
        "parts": [
          15
        ],
        "fma": [
          "FMA13295"
        ]
      },
      {
        "la": "gaster",
        "de": "Magen (Ventriculus)",
        "en": "stomach",
        "parts": [
          5
        ],
        "fma": [
          "FMA7148"
        ]
      },
      {
        "la": "duodenum",
        "de": "Zwölffingerdarm",
        "en": "duodenum",
        "parts": [
          10
        ],
        "fma": [
          "FMA7206"
        ]
      },
      {
        "la": "hepar",
        "de": "Leber",
        "en": "liver",
        "parts": [
          1
        ],
        "fma": [
          "FMA15809",
          "FMA15810",
          "FMA13365"
        ]
      },
      {
        "la": "vesica biliaris",
        "de": "Gallenblase",
        "en": "gallbladder",
        "parts": [
          13
        ],
        "fma": [
          "FMA7202"
        ]
      },
      {
        "la": "pancreas",
        "de": "Bauchspeicheldrüse",
        "en": "pancreas",
        "parts": [
          0
        ],
        "fma": [
          "FMA7198"
        ]
      },
      {
        "la": "splen",
        "de": "Milz (Lien)",
        "en": "spleen",
        "parts": [
          3
        ],
        "fma": [
          "FMA7196"
        ]
      },
      {
        "la": "ren dexter",
        "de": "Rechte Niere",
        "en": "right kidney",
        "parts": [
          17
        ],
        "fma": [
          "FMA7204"
        ]
      },
      {
        "la": "ren sinister",
        "de": "Linke Niere",
        "en": "left kidney",
        "parts": [
          16
        ],
        "fma": [
          "FMA7205"
        ]
      },
      {
        "la": "glandula suprarenalis",
        "de": "Nebenniere",
        "en": "adrenal gland",
        "parts": [
          14
        ],
        "fma": [
          "FMA9604"
        ]
      },
      {
        "la": "caecum",
        "de": "Blinddarm",
        "en": "cecum",
        "parts": [
          11
        ],
        "fma": [
          "FMA14541"
        ]
      },
      {
        "la": "colon ascendens",
        "de": "Aufsteigender Dickdarm",
        "en": "ascending colon",
        "parts": [
          6
        ],
        "fma": [
          "FMA14545"
        ]
      },
      {
        "la": "colon transversum",
        "de": "Querverlaufender Dickdarm",
        "en": "transverse colon",
        "parts": [
          9
        ],
        "fma": [
          "FMA14546"
        ]
      },
      {
        "la": "colon descendens",
        "de": "Absteigender Dickdarm",
        "en": "descending colon",
        "parts": [
          7
        ],
        "fma": [
          "FMA14547"
        ]
      },
      {
        "la": "rectum",
        "de": "Mastdarm",
        "en": "rectum",
        "parts": [
          8
        ],
        "fma": [
          "FMA14544"
        ]
      },
      {
        "la": "vesica urinaria",
        "de": "Harnblase",
        "en": "urinary bladder",
        "parts": [
          18
        ],
        "fma": [
          "FMA15900"
        ]
      }
    ],
    "contextFma": [
      "FMA7480",
      "FMA13478",
      "FMA16581",
      "FMA13295",
      "FMA7394",
      "FMA7131",
      "FMA7148",
      "FMA15809",
      "FMA15810",
      "FMA13365",
      "FMA7202",
      "FMA7198",
      "FMA7196",
      "FMA7204",
      "FMA7205",
      "FMA9604",
      "FMA7206",
      "FMA14541",
      "FMA14545",
      "FMA14546",
      "FMA14547",
      "FMA14544",
      "FMA15900"
    ]
  },
  "pelvis_masculina": {
    "key": "pelvis_masculina",
    "title": "Pelvis masculina (♂)",
    "de": "Männliches Becken & Urogenitalsystem",
    "size": [
      0.72272,
      1.0,
      0.51932
    ],
    "posBytes": 226572,
    "parts": [
      {
        "v": [
          0,
          2823
        ],
        "i": [
          0,
          11961
        ],
        "w": 0,
        "t": [
          16
        ],
        "c": [
          0.0005,
          -0.2255,
          -0.0609
        ]
      },
      {
        "v": [
          2823,
          1202
        ],
        "i": [
          23924,
          5298
        ],
        "w": 0,
        "t": [
          15
        ],
        "c": [
          0.0038,
          -0.1275,
          -0.1349
        ]
      },
      {
        "v": [
          4025,
          3484
        ],
        "i": [
          34520,
          15177
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          0.0181,
          -0.1863,
          -0.1958
        ]
      },
      {
        "v": [
          7509,
          760
        ],
        "i": [
          64876,
          3558
        ],
        "w": 0,
        "t": [
          14
        ],
        "c": [
          -0.0001,
          -0.3151,
          -0.1712
        ]
      },
      {
        "v": [
          8269,
          14122
        ],
        "i": [
          71992,
          61806
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          0.0209,
          -0.2455,
          -0.1216
        ]
      },
      {
        "v": [
          22391,
          888
        ],
        "i": [
          195604,
          5133
        ],
        "w": 0,
        "t": [
          11
        ],
        "c": [
          0.0064,
          -0.1775,
          -0.1404
        ]
      },
      {
        "v": [
          23279,
          637
        ],
        "i": [
          205872,
          3081
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          -0.0047,
          -0.328,
          0.098
        ]
      },
      {
        "v": [
          23916,
          238
        ],
        "i": [
          212036,
          1395
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          -0.0018,
          -0.3342,
          0.097
        ]
      },
      {
        "v": [
          24154,
          693
        ],
        "i": [
          214828,
          3330
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          -0.0023,
          -0.4197,
          0.2217
        ]
      },
      {
        "v": [
          24847,
          1242
        ],
        "i": [
          221488,
          4983
        ],
        "w": 0,
        "t": [
          2
        ],
        "c": [
          0.0119,
          -0.2389,
          0.0549
        ]
      },
      {
        "v": [
          26089,
          299
        ],
        "i": [
          231456,
          942
        ],
        "w": 0,
        "t": [
          3
        ],
        "c": [
          0.0089,
          -0.4416,
          0.1246
        ]
      },
      {
        "v": [
          26388,
          366
        ],
        "i": [
          233340,
          1770
        ],
        "w": 0,
        "t": [
          1
        ],
        "c": [
          -0.0048,
          -0.2165,
          -0.083
        ]
      },
      {
        "v": [
          26754,
          204
        ],
        "i": [
          236880,
          1200
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          -0.0056,
          -0.4616,
          0.1379
        ]
      },
      {
        "v": [
          26958,
          202
        ],
        "i": [
          239280,
          1200
        ],
        "w": 0,
        "t": [
          0
        ],
        "c": [
          -0.0013,
          -0.2672,
          -0.042
        ]
      },
      {
        "v": [
          27160,
          1780
        ],
        "i": [
          241680,
          9669
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          0.0091,
          0.2243,
          -0.0294
        ]
      },
      {
        "v": [
          28940,
          8368
        ],
        "i": [
          261020,
          48327
        ],
        "w": 0,
        "t": [],
        "c": [
          0.0037,
          0.0205,
          -0.1066
        ]
      },
      {
        "v": [
          37308,
          327
        ],
        "i": [
          357676,
          1197
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          -0.0015,
          -0.3185,
          0.0984
        ]
      },
      {
        "v": [
          37635,
          127
        ],
        "i": [
          360072,
          678
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          0.0057,
          -0.1897,
          -0.0266
        ]
      }
    ],
    "terms": [
      {
        "la": "prostata",
        "de": "Vorsteherdrüse (♂)",
        "en": "prostate",
        "parts": [
          13
        ],
        "fma": [
          "FMA9600"
        ]
      },
      {
        "la": "glandula vesiculosa",
        "de": "Bläschendrüse / Samenbläschen (♂)",
        "en": "seminal vesicle",
        "parts": [
          11
        ],
        "fma": [
          "FMA19386"
        ]
      },
      {
        "la": "ductus deferens",
        "de": "Samenleiter (♂)",
        "en": "deferent duct",
        "parts": [
          9
        ],
        "fma": [
          "FMA19234"
        ]
      },
      {
        "la": "epididymis",
        "de": "Nebenhoden (♂)",
        "en": "epididymis",
        "parts": [
          10
        ],
        "fma": [
          "FMA18255"
        ]
      },
      {
        "la": "testis",
        "de": "Hoden (♂)",
        "en": "testis",
        "parts": [
          12
        ],
        "fma": [
          "FMA7210"
        ]
      },
      {
        "la": "corpus cavernosum penis",
        "de": "Schwellkörper des Penis (♂)",
        "en": "corpus cavernosum of penis",
        "parts": [
          6
        ],
        "fma": [
          "FMA19618"
        ]
      },
      {
        "la": "corpus spongiosum penis",
        "de": "Harnröhrenschwellkörper (♂)",
        "en": "corpus spongiosum of penis",
        "parts": [
          7
        ],
        "fma": [
          "FMA19617"
        ]
      },
      {
        "la": "glans penis",
        "de": "Eichel (♂)",
        "en": "glans penis",
        "parts": [
          8
        ],
        "fma": [
          "FMA18247"
        ]
      },
      {
        "la": "vesica urinaria",
        "de": "Harnblase",
        "en": "urinary bladder",
        "parts": [
          17
        ],
        "fma": [
          "FMA15900"
        ]
      },
      {
        "la": "ureter",
        "de": "Harnleiter",
        "en": "ureter",
        "parts": [
          14
        ],
        "fma": [
          "FMA9704"
        ]
      },
      {
        "la": "urethra masculina",
        "de": "Männliche Harnröhre (♂)",
        "en": "male urethra",
        "parts": [
          16
        ],
        "fma": [
          "FMA19667"
        ]
      },
      {
        "la": "rectum",
        "de": "Mastdarm",
        "en": "rectum",
        "parts": [
          5
        ],
        "fma": [
          "FMA14544"
        ]
      },
      {
        "la": "musculus levator ani",
        "de": "Afterheber (Beckenboden)",
        "en": "levator ani",
        "parts": [
          4
        ],
        "fma": [
          "FMA19090",
          "FMA19092"
        ]
      },
      {
        "la": "musculus coccygeus",
        "de": "Steißbeinmuskel",
        "en": "coccygeus",
        "parts": [
          2
        ],
        "fma": [
          "FMA19088"
        ]
      },
      {
        "la": "musculus sphincter ani externus",
        "de": "Äußerer Afterschließmuskel",
        "en": "external anal sphincter",
        "parts": [
          3
        ],
        "fma": [
          "FMA21930"
        ]
      },
      {
        "la": "musculus piriformis",
        "de": "Birnenförmiger Muskel",
        "en": "piriformis",
        "parts": [
          1
        ],
        "fma": [
          "FMA19082"
        ]
      },
      {
        "la": "musculus obturatorius internus",
        "de": "Innerer Hüftlochmuskel",
        "en": "obturator internus",
        "parts": [
          0
        ],
        "fma": [
          "FMA22298"
        ]
      }
    ],
    "contextFma": [
      "FMA16581",
      "FMA7204",
      "FMA7205",
      "FMA9704",
      "FMA15900",
      "FMA19667",
      "FMA14544",
      "FMA9600",
      "FMA19386",
      "FMA19234",
      "FMA18255",
      "FMA7210",
      "FMA19618",
      "FMA19617",
      "FMA18247",
      "FMA19090",
      "FMA19092",
      "FMA19088",
      "FMA21930",
      "FMA19082",
      "FMA22298"
    ]
  },
  "pelvis_feminina": {
    "key": "pelvis_feminina",
    "title": "Pelvis feminina (♀)",
    "de": "Weibliches Becken & Urogenitalsystem",
    "size": [
      0.80793,
      1.0,
      0.40826
    ],
    "posBytes": 216228,
    "parts": [
      {
        "v": [
          0,
          8062
        ],
        "i": [
          0,
          38454
        ],
        "w": 0,
        "t": [],
        "c": [
          0.0137,
          -0.1035,
          -0.0299
        ]
      },
      {
        "v": [
          8062,
          1075
        ],
        "i": [
          76908,
          4674
        ],
        "w": 0,
        "t": [
          16
        ],
        "c": [
          0.0079,
          -0.2008,
          -0.0658
        ]
      },
      {
        "v": [
          9137,
          12691
        ],
        "i": [
          86256,
          54576
        ],
        "w": 0,
        "t": [
          15
        ],
        "c": [
          0.0214,
          -0.3332,
          -0.0489
        ]
      },
      {
        "v": [
          21828,
          784
        ],
        "i": [
          195408,
          4530
        ],
        "w": 0,
        "t": [
          12
        ],
        "c": [
          0.0052,
          -0.2566,
          -0.0708
        ]
      },
      {
        "v": [
          22612,
          1579
        ],
        "i": [
          204468,
          8535
        ],
        "w": 0,
        "t": [
          11
        ],
        "c": [
          0.004,
          0.1879,
          0.0542
        ]
      },
      {
        "v": [
          24191,
          127
        ],
        "i": [
          221540,
          678
        ],
        "w": 0,
        "t": [
          10
        ],
        "c": [
          0.0064,
          -0.271,
          0.0564
        ]
      },
      {
        "v": [
          24318,
          1776
        ],
        "i": [
          222896,
          10080
        ],
        "w": 0,
        "t": [
          13
        ],
        "c": [
          -0.0024,
          -0.1842,
          0.0181
        ]
      },
      {
        "v": [
          26094,
          3690
        ],
        "i": [
          243056,
          21255
        ],
        "w": 0,
        "t": [
          14
        ],
        "c": [
          0.001,
          -0.1119,
          -0.1017
        ]
      },
      {
        "v": [
          29784,
          459
        ],
        "i": [
          285568,
          2742
        ],
        "w": 0,
        "t": [
          0,
          1
        ],
        "c": [
          0.004,
          -0.1773,
          0.024
        ]
      },
      {
        "v": [
          30243,
          561
        ],
        "i": [
          291052,
          3354
        ],
        "w": 0,
        "t": [
          0,
          2
        ],
        "c": [
          0.0029,
          -0.2326,
          -0.0047
        ]
      },
      {
        "v": [
          30804,
          521
        ],
        "i": [
          297760,
          3114
        ],
        "w": 0,
        "t": [
          0,
          3
        ],
        "c": [
          0.0024,
          -0.2971,
          -0.0243
        ]
      },
      {
        "v": [
          31325,
          559
        ],
        "i": [
          303988,
          3342
        ],
        "w": 0,
        "t": [
          4
        ],
        "c": [
          0.0026,
          -0.4079,
          0.0062
        ]
      },
      {
        "v": [
          31884,
          918
        ],
        "i": [
          310672,
          5484
        ],
        "w": 0,
        "t": [
          5
        ],
        "c": [
          0.0054,
          -0.2212,
          -0.0381
        ]
      },
      {
        "v": [
          32802,
          946
        ],
        "i": [
          321640,
          5652
        ],
        "w": 0,
        "t": [
          6
        ],
        "c": [
          0.0033,
          -0.1828,
          -0.0201
        ]
      },
      {
        "v": [
          33748,
          643
        ],
        "i": [
          332944,
          3834
        ],
        "w": 0,
        "t": [
          7
        ],
        "c": [
          0.0114,
          -0.2088,
          -0.0168
        ]
      },
      {
        "v": [
          34391,
          643
        ],
        "i": [
          340612,
          3834
        ],
        "w": 0,
        "t": [
          8
        ],
        "c": [
          0.0094,
          -0.2671,
          0.0884
        ]
      },
      {
        "v": [
          35034,
          1004
        ],
        "i": [
          348280,
          5994
        ],
        "w": 0,
        "t": [
          9
        ],
        "c": [
          0.0049,
          -0.4453,
          0.0853
        ]
      }
    ],
    "terms": [
      {
        "la": "uterus",
        "de": "Gebärmutter (♀)",
        "en": "uterus",
        "parts": [
          8,
          9,
          10
        ],
        "fma": [
          "FMA17740",
          "FMA17739",
          "FMA17742"
        ]
      },
      {
        "la": "fundus uteri",
        "de": "Gebärmutterkuppel (♀)",
        "en": "fundus of uterus",
        "parts": [
          8
        ],
        "fma": [
          "FMA17740"
        ]
      },
      {
        "la": "corpus uteri",
        "de": "Gebärmutterkörper (♀)",
        "en": "body of uterus",
        "parts": [
          9
        ],
        "fma": [
          "FMA17739"
        ]
      },
      {
        "la": "cervix uteri",
        "de": "Gebärmutterhals (♀)",
        "en": "cervix of uterus",
        "parts": [
          10
        ],
        "fma": [
          "FMA17742"
        ]
      },
      {
        "la": "vagina",
        "de": "Scheide (♀)",
        "en": "vagina",
        "parts": [
          11
        ],
        "fma": [
          "FMA19949"
        ]
      },
      {
        "la": "ovarium",
        "de": "Eierstock (♀)",
        "en": "ovary",
        "parts": [
          12
        ],
        "fma": [
          "FMA7209"
        ]
      },
      {
        "la": "tuba uterina",
        "de": "Eileiter / Salpinx (♀)",
        "en": "uterine tube",
        "parts": [
          13
        ],
        "fma": [
          "FMA18245"
        ]
      },
      {
        "la": "ligamentum ovarii proprium",
        "de": "Eigenband des Eierstocks (♀)",
        "en": "proper ovarian ligament",
        "parts": [
          14
        ],
        "fma": [
          "FMA18625"
        ]
      },
      {
        "la": "ligamentum teres uteri",
        "de": "Rundes Mutterband (♀)",
        "en": "round ligament of uterus",
        "parts": [
          15
        ],
        "fma": [
          "FMA19681"
        ]
      },
      {
        "la": "clitoris",
        "de": "Klitoris (♀)",
        "en": "clitoris",
        "parts": [
          16
        ],
        "fma": [
          "FMA9905"
        ]
      },
      {
        "la": "vesica urinaria",
        "de": "Harnblase",
        "en": "urinary bladder",
        "parts": [
          5
        ],
        "fma": [
          "FMA15900"
        ]
      },
      {
        "la": "ureter",
        "de": "Harnleiter",
        "en": "ureter",
        "parts": [
          4
        ],
        "fma": [
          "FMA9704"
        ]
      },
      {
        "la": "rectum",
        "de": "Mastdarm",
        "en": "rectum",
        "parts": [
          3
        ],
        "fma": [
          "FMA14544"
        ]
      },
      {
        "la": "os coxae",
        "de": "Hüftbein",
        "en": "hip bone",
        "parts": [
          6
        ],
        "fma": [
          "FMA16586",
          "FMA16587"
        ]
      },
      {
        "la": "os sacrum",
        "de": "Kreuzbein",
        "en": "sacrum",
        "parts": [
          7
        ],
        "fma": [
          "FMA16202"
        ]
      },
      {
        "la": "musculus levator ani",
        "de": "Afterheber (Beckenboden)",
        "en": "levator ani",
        "parts": [
          2
        ],
        "fma": [
          "FMA19090",
          "FMA19092"
        ]
      },
      {
        "la": "musculus piriformis",
        "de": "Birnenförmiger Muskel",
        "en": "piriformis",
        "parts": [
          1
        ],
        "fma": [
          "FMA19082"
        ]
      }
    ],
    "contextFma": [
      "FMA16581",
      "FMA7204",
      "FMA7205",
      "FMA9704",
      "FMA15900",
      "FMA14544",
      "FMA17740",
      "FMA17739",
      "FMA17742",
      "FMA19949",
      "FMA7209",
      "FMA18245",
      "FMA18625",
      "FMA19681",
      "FMA9905",
      "FMA19090",
      "FMA19092",
      "FMA19088",
      "FMA21930",
      "FMA19082",
      "FMA22298"
    ]
  }
};
export const AETHER_DECK_ORDER = ["corpus", "viscera", "cranium", "encephalon", "cor", "thorax", "pulmo", "columna", "membra", "vasa", "pelvis_masculina", "pelvis_feminina"] as const;
