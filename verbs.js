const WORLDS = [
  {
    "name": "Jungle Trail",
    "subtitle": "River, ruins and vines",
    "theme": 0,
    "verbs": [
      {
        "base": "run",
        "past": [
          "ran"
        ],
        "sentence": "He **ran** along the jungle path.",
        "sheet": 1,
        "tile": 0,
        "wrong": [
          "runed",
          "runned"
        ],
        "detail": ""
      },
      {
        "base": "swim",
        "past": [
          "swam"
        ],
        "sentence": "He **swam** across the river.",
        "sheet": 1,
        "tile": 1,
        "wrong": [
          "swimmed",
          "swum"
        ],
        "detail": ""
      },
      {
        "base": "hide",
        "past": [
          "hid"
        ],
        "sentence": "He **hid** behind a tree.",
        "sheet": 1,
        "tile": 2,
        "wrong": [
          "hided",
          "hidden"
        ],
        "detail": ""
      },
      {
        "base": "ride",
        "past": [
          "rode"
        ],
        "sentence": "He **rode** a bicycle.",
        "sheet": 1,
        "tile": 3,
        "wrong": [
          "rided",
          "ridden"
        ],
        "detail": ""
      },
      {
        "base": "fly",
        "past": [
          "flew"
        ],
        "sentence": "He **flew** over the valley.",
        "sheet": 1,
        "tile": 4,
        "wrong": [
          "flied",
          "flown"
        ],
        "detail": ""
      },
      {
        "base": "swing",
        "past": [
          "swung"
        ],
        "sentence": "He **swung** on a vine.",
        "sheet": 1,
        "tile": 5,
        "wrong": [
          "swinged",
          "swang"
        ],
        "detail": ""
      },
      {
        "base": "drink",
        "past": [
          "drank"
        ],
        "sentence": "He **drank** some water.",
        "sheet": 1,
        "tile": 6,
        "wrong": [
          "drinked",
          "drunk"
        ],
        "detail": ""
      },
      {
        "base": "eat",
        "past": [
          "ate"
        ],
        "sentence": "He **ate** an apple.",
        "sheet": 1,
        "tile": 7,
        "wrong": [
          "eated",
          "eaten"
        ],
        "detail": ""
      },
      {
        "base": "take",
        "past": [
          "took"
        ],
        "sentence": "He **took** a golden key.",
        "sheet": 1,
        "tile": 8,
        "wrong": [
          "taked",
          "taken"
        ],
        "detail": ""
      },
      {
        "base": "put",
        "past": [
          "put"
        ],
        "sentence": "He **put** a stone on the button.",
        "sheet": 1,
        "tile": 9,
        "wrong": [
          "puted",
          "putted"
        ],
        "detail": ""
      },
      {
        "base": "find",
        "past": [
          "found"
        ],
        "sentence": "He **found** a gold coin.",
        "sheet": 7,
        "tile": 0,
        "wrong": [
          "finded",
          "founded"
        ],
        "detail": ""
      },
      {
        "base": "go",
        "past": [
          "went"
        ],
        "sentence": "He **went** through a stone tunnel.",
        "sheet": 1,
        "tile": 11,
        "wrong": [
          "goed",
          "gone"
        ],
        "detail": ""
      }
    ]
  },
  {
    "name": "Crystal Cave",
    "subtitle": "Tunnels and treasure",
    "theme": 1,
    "verbs": [
      {
        "base": "come",
        "past": [
          "came"
        ],
        "sentence": "He **came** to a little cabin.",
        "sheet": 2,
        "tile": 0,
        "wrong": [
          "comed",
          "come"
        ],
        "detail": ""
      },
      {
        "base": "fall",
        "past": [
          "fell"
        ],
        "sentence": "He **fell** onto a trampoline.",
        "sheet": 2,
        "tile": 1,
        "wrong": [
          "falled",
          "fallen"
        ],
        "detail": ""
      },
      {
        "base": "leave",
        "past": [
          "left"
        ],
        "sentence": "He **left** the cave.",
        "sheet": 2,
        "tile": 2,
        "wrong": [
          "leaved",
          "leave"
        ],
        "detail": ""
      },
      {
        "base": "lie",
        "past": [
          "lay"
        ],
        "sentence": "He **lay** on the grass.",
        "sheet": 2,
        "tile": 3,
        "wrong": [
          "lied",
          "lain"
        ],
        "detail": "to lie down"
      },
      {
        "base": "sit",
        "past": [
          "sat"
        ],
        "sentence": "He **sat** in a mine cart.",
        "sheet": 2,
        "tile": 4,
        "wrong": [
          "sitted",
          "sit"
        ],
        "detail": ""
      },
      {
        "base": "wear",
        "past": [
          "wore"
        ],
        "sentence": "He **wore** a protective suit.",
        "sheet": 2,
        "tile": 5,
        "wrong": [
          "weared",
          "worn"
        ],
        "detail": ""
      },
      {
        "base": "begin",
        "past": [
          "began"
        ],
        "sentence": "He **began** the race.",
        "sheet": 2,
        "tile": 8,
        "wrong": [
          "begined",
          "begun"
        ],
        "detail": ""
      },
      {
        "base": "choose",
        "past": [
          "chose"
        ],
        "sentence": "He **chose** a treasure chest.",
        "sheet": 2,
        "tile": 10,
        "wrong": [
          "choosed",
          "chosen"
        ],
        "detail": ""
      },
      {
        "base": "draw",
        "past": [
          "drew"
        ],
        "sentence": "He **drew** a star.",
        "sheet": 2,
        "tile": 11,
        "wrong": [
          "drawed",
          "drawn"
        ],
        "detail": ""
      },
      {
        "base": "make",
        "past": [
          "made"
        ],
        "sentence": "He **made** a ladder.",
        "sheet": 3,
        "tile": 3,
        "wrong": [
          "maked",
          "maken"
        ],
        "detail": ""
      },
      {
        "base": "set",
        "past": [
          "set"
        ],
        "sentence": "He **set** a timer.",
        "sheet": 3,
        "tile": 4,
        "wrong": [
          "setted",
          "sat"
        ],
        "detail": ""
      },
      {
        "base": "do",
        "past": [
          "did"
        ],
        "sentence": "He **did** a puzzle.",
        "sheet": 3,
        "tile": 8,
        "wrong": [
          "doed",
          "done"
        ],
        "detail": ""
      }
    ]
  },
  {
    "name": "Forest Village",
    "subtitle": "Shops and friendly characters",
    "theme": 2,
    "verbs": [
      {
        "base": "buy",
        "past": [
          "bought"
        ],
        "sentence": "He **bought** a rope.",
        "sheet": 2,
        "tile": 9,
        "wrong": [
          "buyed",
          "brought"
        ],
        "detail": ""
      },
      {
        "base": "feed",
        "past": [
          "fed"
        ],
        "sentence": "He **fed** a little bird.",
        "sheet": 3,
        "tile": 0,
        "wrong": [
          "feeded",
          "feed"
        ],
        "detail": ""
      },
      {
        "base": "get",
        "past": [
          "got"
        ],
        "sentence": "He **got** a trophy.",
        "sheet": 3,
        "tile": 1,
        "wrong": [
          "getted",
          "get"
        ],
        "detail": ""
      },
      {
        "base": "give",
        "past": [
          "gave"
        ],
        "sentence": "He **gave** the guard a key.",
        "sheet": 3,
        "tile": 2,
        "wrong": [
          "gived",
          "given"
        ],
        "detail": ""
      },
      {
        "base": "show",
        "past": [
          "showed"
        ],
        "sentence": "He **showed** his badge to the guard.",
        "sheet": 3,
        "tile": 5,
        "wrong": [
          "show",
          "shown"
        ],
        "detail": ""
      },
      {
        "base": "spend",
        "past": [
          "spent"
        ],
        "sentence": "He **spent** some coins.",
        "sheet": 3,
        "tile": 6,
        "wrong": [
          "spended",
          "spend"
        ],
        "detail": ""
      },
      {
        "base": "have",
        "past": [
          "had"
        ],
        "sentence": "He **had** a rope in his backpack.",
        "sheet": 3,
        "tile": 7,
        "wrong": [
          "haved",
          "has"
        ],
        "detail": ""
      },
      {
        "base": "let",
        "past": [
          "let"
        ],
        "sentence": "He **let** the bird out of the cage.",
        "sheet": 3,
        "tile": 9,
        "wrong": [
          "letted",
          "let's"
        ],
        "detail": ""
      },
      {
        "base": "meet",
        "past": [
          "met"
        ],
        "sentence": "He **met** a friendly monster.",
        "sheet": 3,
        "tile": 10,
        "wrong": [
          "meeted",
          "meet"
        ],
        "detail": ""
      },
      {
        "base": "say",
        "past": [
          "said"
        ],
        "sentence": "He **said** hello to the guard.",
        "sheet": 4,
        "tile": 1,
        "wrong": [
          "sayed",
          "say"
        ],
        "detail": ""
      },
      {
        "base": "tell",
        "past": [
          "told"
        ],
        "sentence": "He **told** the wizard the password.",
        "sheet": 4,
        "tile": 2,
        "wrong": [
          "telled",
          "tell"
        ],
        "detail": ""
      },
      {
        "base": "read",
        "past": [
          "read"
        ],
        "sentence": "He **read** a map.",
        "sheet": 4,
        "tile": 4,
        "wrong": [
          "readed",
          "rode"
        ],
        "detail": ""
      },
      {
        "base": "be born",
        "past": [
          "was born"
        ],
        "sentence": "He **was born** in a little cabin.",
        "sheet": 5,
        "tile": 2,
        "wrong": [
          "were born",
          "be born"
        ],
        "detail": "he"
      }
    ]
  },
  {
    "name": "Magic Castle",
    "subtitle": "Spells and the final escape",
    "theme": 3,
    "verbs": [
      {
        "base": "become",
        "past": [
          "became"
        ],
        "sentence": "He **became** a superhero.",
        "sheet": 2,
        "tile": 6,
        "wrong": [
          "becomed",
          "become"
        ],
        "detail": ""
      },
      {
        "base": "grow",
        "past": [
          "grew"
        ],
        "sentence": "He **grew** much taller.",
        "sheet": 2,
        "tile": 7,
        "wrong": [
          "growed",
          "grown"
        ],
        "detail": ""
      },
      {
        "base": "hear",
        "past": [
          "heard"
        ],
        "sentence": "He **heard** a noise.",
        "sheet": 3,
        "tile": 11,
        "wrong": [
          "heared",
          "hear"
        ],
        "detail": ""
      },
      {
        "base": "see",
        "past": [
          "saw"
        ],
        "sentence": "He **saw** the glowing exit.",
        "sheet": 4,
        "tile": 0,
        "wrong": [
          "seed",
          "seen"
        ],
        "detail": ""
      },
      {
        "base": "sing",
        "past": [
          "sang"
        ],
        "sentence": "He **sang** a song.",
        "sheet": 4,
        "tile": 3,
        "wrong": [
          "singed",
          "sung"
        ],
        "detail": ""
      },
      {
        "base": "write",
        "past": [
          "wrote"
        ],
        "sentence": "He **wrote** in his notebook.",
        "sheet": 4,
        "tile": 5,
        "wrong": [
          "writed",
          "written"
        ],
        "detail": ""
      },
      {
        "base": "think",
        "past": [
          "thought"
        ],
        "sentence": "He **thought** of a plan.",
        "sheet": 4,
        "tile": 6,
        "wrong": [
          "thinked",
          "think"
        ],
        "detail": ""
      },
      {
        "base": "know",
        "past": [
          "knew"
        ],
        "sentence": "He **knew** the right way.",
        "sheet": 4,
        "tile": 7,
        "wrong": [
          "knowed",
          "known"
        ],
        "detail": ""
      },
      {
        "base": "learn",
        "past": [
          "learnt",
          "learned"
        ],
        "sentence": "He **learnt** a new magic trick.",
        "sheet": 4,
        "tile": 8,
        "wrong": [
          "learn",
          "lernt"
        ],
        "detail": ""
      },
      {
        "base": "feel",
        "past": [
          "felt"
        ],
        "sentence": "He **felt** tired.",
        "sheet": 4,
        "tile": 9,
        "wrong": [
          "feeled",
          "feel"
        ],
        "detail": ""
      },
      {
        "base": "sleep",
        "past": [
          "slept"
        ],
        "sentence": "He **slept** in a tent.",
        "sheet": 4,
        "tile": 10,
        "wrong": [
          "sleeped",
          "sleep"
        ],
        "detail": ""
      },
      {
        "base": "wake",
        "past": [
          "woke"
        ],
        "sentence": "He **woke** up.",
        "sheet": 4,
        "tile": 11,
        "wrong": [
          "waked",
          "woken"
        ],
        "detail": ""
      },
      {
        "base": "be",
        "past": [
          "was"
        ],
        "sentence": "He **was** in a warm cabin.",
        "sheet": 5,
        "tile": 0,
        "wrong": [
          "were",
          "been"
        ],
        "detail": "he"
      },
      {
        "base": "win",
        "past": [
          "won"
        ],
        "sentence": "He **won** a trophy!",
        "sheet": 5,
        "tile": 1,
        "wrong": [
          "winned",
          "win"
        ],
        "detail": ""
      }
    ]
  }
];
