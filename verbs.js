const WORLDS = [
  {
    "name": "Jungle Trail",
    "subtitle": "River, ruins and vines",
    "theme": 0,
    "kit": {},
    "money": 0,
    "verbs": [
      {
        "base": "run",
        "past": [
          "ran"
        ],
        "sentence": "He **ran** along the path.",
        "wrong": [
          "runed",
          "runned"
        ],
        "detail": "",
        "context": "The monster is coming! Run along the trail.",
        "move": {
          "kind": "dash",
          "pose": "run",
          "duration": 3.1,
          "length": 300
        }
      },
      {
        "base": "hide",
        "past": [
          "hid"
        ],
        "sentence": "He **hid** behind a tree.",
        "wrong": [
          "hided",
          "hidden"
        ],
        "detail": "",
        "context": "There is a big tree. Hide behind it.",
        "move": {
          "kind": "hide",
          "pose": "crouch",
          "duration": 3.8
        }
      },
      {
        "base": "find",
        "past": [
          "found"
        ],
        "sentence": "He **found** a gold coin.",
        "wrong": [
          "finded",
          "founded"
        ],
        "detail": "",
        "context": "Something is shining under the leaves.",
        "move": {
          "kind": "interact",
          "pose": "bend",
          "duration": 3.5,
          "scene": "coin",
          "carry": "coin"
        }
      },
      {
        "base": "put",
        "past": [
          "put"
        ],
        "sentence": "He **put** the coin in his backpack.",
        "wrong": [
          "puted",
          "putted"
        ],
        "detail": "",
        "context": "The coin is in his hand. Put it in the backpack.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.3,
          "scene": "coin",
          "requires": [
            "held:coin"
          ],
          "money": 1,
          "carry": null
        }
      },
      {
        "base": "take",
        "past": [
          "took"
        ],
        "sentence": "He **took** a golden key.",
        "wrong": [
          "taked",
          "taken"
        ],
        "detail": "",
        "context": "A key is on the stone. Take it for the cave door.",
        "move": {
          "kind": "interact",
          "pose": "take",
          "duration": 3.6,
          "gain": [
            "key"
          ]
        }
      },
      {
        "base": "swim",
        "past": [
          "swam"
        ],
        "sentence": "He **swam** across the river.",
        "wrong": [
          "swimmed",
          "swum"
        ],
        "detail": "",
        "context": "The river blocks the way. Swim to the other bank.",
        "move": {
          "kind": "swim",
          "pose": "swim",
          "duration": 4.6,
          "length": 350
        }
      },
      {
        "base": "swing",
        "past": [
          "swung"
        ],
        "sentence": "He **swung** on a vine.",
        "wrong": [
          "swinged",
          "swang"
        ],
        "detail": "",
        "context": "A vine hangs from a tree over the gap.",
        "move": {
          "kind": "swing",
          "pose": "swing",
          "duration": 4.2,
          "length": 310
        }
      },
      {
        "base": "drink",
        "past": [
          "drank"
        ],
        "sentence": "He **drank** some water.",
        "wrong": [
          "drinked",
          "drunk"
        ],
        "detail": "",
        "context": "A full bottle is on the rock. Have a drink.",
        "move": {
          "kind": "interact",
          "pose": "drink",
          "duration": 3.8
        }
      },
      {
        "base": "eat",
        "past": [
          "ate"
        ],
        "sentence": "He **ate** an apple.",
        "wrong": [
          "eated",
          "eaten"
        ],
        "detail": "",
        "context": "There is a ripe apple on the low branch.",
        "move": {
          "kind": "interact",
          "pose": "eat",
          "duration": 3.8
        }
      },
      {
        "base": "ride",
        "past": [
          "rode"
        ],
        "sentence": "He **rode** a bike.",
        "wrong": [
          "rided",
          "ridden"
        ],
        "detail": "",
        "context": "A bike is parked beside the trail.",
        "move": {
          "kind": "ride",
          "pose": "bike",
          "duration": 4.5,
          "length": 360
        }
      },
      {
        "base": "fly",
        "past": [
          "flew"
        ],
        "sentence": "He **flew** over the waterfall.",
        "wrong": [
          "flied",
          "flown"
        ],
        "detail": "",
        "context": "A jetpack is on the rock. Use it to fly across.",
        "move": {
          "kind": "fly",
          "pose": "fly",
          "duration": 4.5,
          "length": 350
        }
      },
      {
        "base": "go",
        "past": [
          "went"
        ],
        "sentence": "He **went** into the cave.",
        "wrong": [
          "goed",
          "gone"
        ],
        "detail": "",
        "context": "The cave door is locked. Use the key from your bag.",
        "move": {
          "kind": "portal",
          "pose": "run",
          "duration": 4,
          "requires": [
            "key"
          ],
          "lose": [
            "key"
          ]
        }
      }
    ]
  },
  {
    "name": "Crystal Cave",
    "subtitle": "Tunnels and treasure",
    "theme": 1,
    "kit": {},
    "money": 0,
    "verbs": [
      {
        "base": "come",
        "past": [
          "came"
        ],
        "sentence": "He **came** to the miner's hut.",
        "wrong": [
          "comed",
          "come"
        ],
        "detail": "",
        "context": "The miner is waiting outside his hut.",
        "move": {
          "kind": "approach",
          "pose": "run",
          "duration": 3.6,
          "length": 220
        }
      },
      {
        "base": "wear",
        "past": [
          "wore"
        ],
        "sentence": "He **wore** a helmet.",
        "wrong": [
          "weared",
          "worn"
        ],
        "detail": "",
        "context": "A helmet with a lamp is ready on the shelf.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.5,
          "gain": [
            "helmet"
          ]
        }
      },
      {
        "base": "choose",
        "past": [
          "chose"
        ],
        "sentence": "He **chose** the cart on the left.",
        "wrong": [
          "choosed",
          "chosen"
        ],
        "detail": "",
        "context": "Two mine carts are waiting at the start.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 3.5,
          "scene": "carts",
          "flag": "cart"
        }
      },
      {
        "base": "sit",
        "past": [
          "sat"
        ],
        "sentence": "He **sat** in the cart.",
        "wrong": [
          "sitted",
          "sit"
        ],
        "detail": "",
        "context": "Your chosen cart is still here. Sit in it.",
        "move": {
          "kind": "interact",
          "pose": "cart",
          "duration": 3.6,
          "scene": "carts",
          "endPose": "cart",
          "requires": [
            "flag:cart"
          ],
          "flag": "seated"
        }
      },
      {
        "base": "begin",
        "past": [
          "began"
        ],
        "sentence": "He **began** the race.",
        "wrong": [
          "begined",
          "begun"
        ],
        "detail": "",
        "context": "You are in the cart. The starting signal is red.",
        "move": {
          "kind": "cart",
          "pose": "cart",
          "duration": 4.5,
          "scene": "carts",
          "length": 360,
          "requires": [
            "flag:seated"
          ]
        }
      },
      {
        "base": "fall",
        "past": [
          "fell"
        ],
        "sentence": "He **fell** onto a cushion.",
        "wrong": [
          "falled",
          "fallen"
        ],
        "detail": "",
        "context": "A soft cushion is waiting below the low ledge.",
        "move": {
          "kind": "fall",
          "pose": "jump",
          "duration": 4.1,
          "length": 210
        }
      },
      {
        "base": "lie",
        "past": [
          "lay"
        ],
        "sentence": "He **lay** on a mat.",
        "wrong": [
          "lied",
          "lain"
        ],
        "detail": "to lie down",
        "context": "A mat is laid out in a quiet corner.",
        "move": {
          "kind": "interact",
          "pose": "crawl",
          "duration": 3.8,
          "endPose": "crawl"
        }
      },
      {
        "base": "do",
        "past": [
          "did"
        ],
        "sentence": "He **did** a puzzle.",
        "wrong": [
          "doed",
          "done"
        ],
        "detail": "",
        "context": "The puzzle board is missing a piece.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 4
        }
      },
      {
        "base": "draw",
        "past": [
          "drew"
        ],
        "sentence": "He **drew** a star.",
        "wrong": [
          "drawed",
          "drawn"
        ],
        "detail": "",
        "context": "A pencil and a blank sheet are on the table.",
        "move": {
          "kind": "interact",
          "pose": "draw",
          "duration": 4.1,
          "gain": [
            "star"
          ]
        }
      },
      {
        "base": "set",
        "past": [
          "set"
        ],
        "sentence": "He **set** the clock to three o’clock.",
        "wrong": [
          "setted",
          "sat"
        ],
        "detail": "",
        "context": "Use your star drawing to activate the clock. The note says 3:00.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4,
          "requires": [
            "star"
          ],
          "lose": [
            "star"
          ]
        }
      },
      {
        "base": "make",
        "past": [
          "made"
        ],
        "sentence": "He **made** a ladder.",
        "wrong": [
          "maked",
          "maken"
        ],
        "detail": "",
        "context": "Pieces of wood are on the ground by the ledge.",
        "move": {
          "kind": "build",
          "pose": "idle",
          "duration": 4.7
        }
      },
      {
        "base": "leave",
        "past": [
          "left"
        ],
        "sentence": "He **left** the cave.",
        "wrong": [
          "leaved",
          "leave"
        ],
        "detail": "",
        "context": "The ladder led you to the open cave exit.",
        "move": {
          "kind": "portal",
          "pose": "run",
          "duration": 3.8
        }
      }
    ]
  },
  {
    "name": "Forest Village",
    "subtitle": "Friendly faces and useful things",
    "theme": 2,
    "kit": {
      "apple": 1
    },
    "money": 5,
    "verbs": [
      {
        "base": "meet",
        "past": [
          "met"
        ],
        "sentence": "He **met** a little hedgehog.",
        "wrong": [
          "meeted",
          "meet"
        ],
        "detail": "",
        "context": "A friendly hedgehog is waiting by the path.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.5,
          "scene": "hedgehog"
        }
      },
      {
        "base": "say",
        "past": [
          "said"
        ],
        "sentence": "He **said** hello.",
        "wrong": [
          "sayed",
          "say"
        ],
        "detail": "",
        "context": "The hedgehog is still beside you. Say hello!",
        "move": {
          "kind": "interact",
          "pose": "cheer",
          "duration": 3.4,
          "scene": "hedgehog"
        }
      },
      {
        "base": "buy",
        "past": [
          "bought"
        ],
        "sentence": "He **bought** a rope.",
        "wrong": [
          "buyed",
          "brought"
        ],
        "detail": "",
        "context": "The shopkeeper has a rope for sale (2 coins).",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4.2,
          "requires": [
            "money:2"
          ],
          "money": -2,
          "gain": [
            "rope"
          ]
        }
      },
      {
        "base": "have",
        "past": [
          "had"
        ],
        "sentence": "He **had** a rope in his backpack.",
        "wrong": [
          "haved",
          "has"
        ],
        "detail": "",
        "context": "Look at the rope you bought. It is in your bag.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.5,
          "requires": [
            "rope"
          ]
        }
      },
      {
        "base": "feed",
        "past": [
          "fed"
        ],
        "sentence": "He **fed** a little bird.",
        "wrong": [
          "feeded",
          "feed"
        ],
        "detail": "",
        "context": "There is a bird in a cage and a sack of seeds.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.8,
          "scene": "bird",
          "flag": "fed"
        }
      },
      {
        "base": "let",
        "past": [
          "let"
        ],
        "sentence": "He **let** the bird out of the cage.",
        "wrong": [
          "letted",
          "let's"
        ],
        "detail": "",
        "context": "The bird has eaten. Open its cage.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4.1,
          "scene": "bird",
          "requires": [
            "flag:fed"
          ]
        }
      },
      {
        "base": "give",
        "past": [
          "gave"
        ],
        "sentence": "He **gave** the farmer an apple.",
        "wrong": [
          "gived",
          "given"
        ],
        "detail": "",
        "context": "The apple you packed is in your backpack.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.9,
          "requires": [
            "apple"
          ],
          "lose": [
            "apple"
          ],
          "scene": "reward"
        }
      },
      {
        "base": "get",
        "past": [
          "got"
        ],
        "sentence": "He **got** a badge.",
        "wrong": [
          "getted",
          "get"
        ],
        "detail": "",
        "context": "The farmer offers you an explorer badge in thanks.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.7,
          "scene": "reward",
          "gain": [
            "badge"
          ]
        }
      },
      {
        "base": "show",
        "past": [
          "showed"
        ],
        "sentence": "He **showed** his badge to the guard.",
        "wrong": [
          "show",
          "shown"
        ],
        "detail": "",
        "context": "The guard needs to see your new badge.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4.1,
          "requires": [
            "badge"
          ]
        }
      },
      {
        "base": "tell",
        "past": [
          "told"
        ],
        "sentence": "He **told** the wizard the password.",
        "wrong": [
          "telled",
          "tell"
        ],
        "detail": "",
        "context": "The badge says STAR. Tell the wizard the word.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4.2,
          "requires": [
            "badge"
          ],
          "gain": [
            "map"
          ]
        }
      },
      {
        "base": "read",
        "past": [
          "read"
        ],
        "sentence": "He **read** a map.",
        "wrong": [
          "readed",
          "rode"
        ],
        "detail": "",
        "context": "The wizard gave you a map. Read it.",
        "move": {
          "kind": "interact",
          "pose": "read",
          "duration": 3.8,
          "requires": [
            "map"
          ]
        }
      },
      {
        "base": "be born",
        "past": [
          "was born"
        ],
        "sentence": "He **was born** in this village.",
        "wrong": [
          "were born",
          "be born"
        ],
        "detail": "he",
        "context": "Look at the baby photo outside his childhood home.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 4
        }
      },
      {
        "base": "spend",
        "past": [
          "spent"
        ],
        "sentence": "He **spent** three coins.",
        "wrong": [
          "spended",
          "spend"
        ],
        "detail": "",
        "context": "The ferry to the castle costs 3 coins.",
        "move": {
          "kind": "ferry",
          "pose": "idle",
          "duration": 5.2,
          "length": 350,
          "requires": [
            "money:3"
          ],
          "money": -3
        }
      }
    ]
  },
  {
    "name": "Magic Castle",
    "subtitle": "Spells, secrets and a final reward",
    "theme": 3,
    "kit": {},
    "money": 0,
    "verbs": [
      {
        "base": "hear",
        "past": [
          "heard"
        ],
        "sentence": "He **heard** a bell.",
        "wrong": [
          "heared",
          "hear"
        ],
        "detail": "",
        "context": "A bell is hanging beside the path.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.5
        }
      },
      {
        "base": "see",
        "past": [
          "saw"
        ],
        "sentence": "He **saw** a glowing door.",
        "wrong": [
          "seed",
          "seen"
        ],
        "detail": "",
        "context": "It is dark. Look ahead.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.8
        }
      },
      {
        "base": "think",
        "past": [
          "thought"
        ],
        "sentence": "He **thought** of a plan.",
        "wrong": [
          "thinked",
          "think"
        ],
        "detail": "",
        "context": "The door needs a magic word and a song.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 3.7
        }
      },
      {
        "base": "write",
        "past": [
          "wrote"
        ],
        "sentence": "He **wrote** a magic word.",
        "wrong": [
          "writed",
          "written"
        ],
        "detail": "",
        "context": "A pencil and paper are ready. Write STAR.",
        "move": {
          "kind": "interact",
          "pose": "write",
          "duration": 4.2,
          "scene": "magicdoor",
          "gain": [
            "word"
          ]
        }
      },
      {
        "base": "sing",
        "past": [
          "sang"
        ],
        "sentence": "He **sang** a song.",
        "wrong": [
          "singed",
          "sung"
        ],
        "detail": "",
        "context": "The word is written. Now sing to open the door.",
        "move": {
          "kind": "interact",
          "pose": "sing",
          "duration": 4.2,
          "scene": "magicdoor",
          "requires": [
            "word"
          ]
        }
      },
      {
        "base": "learn",
        "past": [
          "learnt",
          "learned"
        ],
        "sentence": "He **learnt** a magic trick.",
        "wrong": [
          "learn",
          "lernt"
        ],
        "detail": "",
        "context": "Watch the wizard make a small plant grow.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 4.4,
          "scene": "wizard",
          "gain": [
            "wand"
          ]
        }
      },
      {
        "base": "become",
        "past": [
          "became"
        ],
        "sentence": "He **became** a wizard.",
        "wrong": [
          "becomed",
          "become"
        ],
        "detail": "",
        "context": "The wizard offers you a hat and a cloak.",
        "move": {
          "kind": "interact",
          "pose": "cheer",
          "duration": 4.2,
          "scene": "wizard",
          "requires": [
            "wand"
          ],
          "gain": [
            "wizard"
          ]
        }
      },
      {
        "base": "grow",
        "past": [
          "grew"
        ],
        "sentence": "He **grew** a magic plant.",
        "wrong": [
          "growed",
          "grown"
        ],
        "detail": "",
        "context": "The seed and its pot are ready. Use the wand.",
        "move": {
          "kind": "grow",
          "pose": "idle",
          "duration": 4.9,
          "requires": [
            "wand"
          ]
        }
      },
      {
        "base": "know",
        "past": [
          "knew"
        ],
        "sentence": "He **knew** which lever to pull.",
        "wrong": [
          "knowed",
          "known"
        ],
        "detail": "",
        "context": "Remember the star from the magic word.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 4,
          "requires": [
            "word"
          ]
        }
      },
      {
        "base": "feel",
        "past": [
          "felt"
        ],
        "sentence": "He **felt** tired.",
        "wrong": [
          "feeled",
          "feel"
        ],
        "detail": "",
        "context": "It has been a long journey. The hero needs a rest.",
        "move": {
          "kind": "interact",
          "pose": "crouch",
          "duration": 3.7
        }
      },
      {
        "base": "be",
        "past": [
          "was"
        ],
        "sentence": "He **was** at a safe house.",
        "wrong": [
          "were",
          "been"
        ],
        "detail": "he",
        "context": "The safe house is just ahead.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.5,
          "scene": "rest"
        }
      },
      {
        "base": "sleep",
        "past": [
          "slept"
        ],
        "sentence": "He **slept** in a sleeping bag.",
        "wrong": [
          "sleeped",
          "sleep"
        ],
        "detail": "",
        "context": "A sleeping bag is ready at the safe house.",
        "move": {
          "kind": "interact",
          "pose": "sleep",
          "duration": 4.3,
          "scene": "rest",
          "endPose": "sleep"
        }
      },
      {
        "base": "wake",
        "past": [
          "woke"
        ],
        "sentence": "He **woke** up.",
        "wrong": [
          "waked",
          "woken"
        ],
        "detail": "",
        "context": "Morning comes. He is still in the sleeping bag.",
        "move": {
          "kind": "interact",
          "pose": "wake",
          "duration": 4,
          "scene": "rest"
        }
      },
      {
        "base": "win",
        "past": [
          "won"
        ],
        "sentence": "He **won** a trophy.",
        "wrong": [
          "winned",
          "win"
        ],
        "detail": "",
        "context": "The trophy is waiting at the finish.",
        "move": {
          "kind": "interact",
          "pose": "trophy",
          "duration": 4.1,
          "gain": [
            "trophy"
          ],
          "endPose": "trophy"
        }
      }
    ]
  }
];
