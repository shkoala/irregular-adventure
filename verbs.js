const WORLDS = [
  {
    "name": "Jungle Trail",
    "subtitle": "Outrun the monster and reach the cave.",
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
        "context": "The monster is behind you! Run to the big tree.",
        "move": {
          "kind": "dash",
          "pose": "run",
          "duration": 3.1,
          "length": 300
        },
        "note": "A big tree is just ahead."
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
        "context": "Hide behind the tree. The monster cannot see you.",
        "move": {
          "kind": "hide",
          "pose": "crouch",
          "duration": 3.8,
          "scene": "tree-coin",
          "threat": "search"
        },
        "note": "The monster turns back to look for you."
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
        "context": "A coin is under the leaves by the tree. Look there.",
        "move": {
          "kind": "interact",
          "pose": "bend",
          "duration": 3.5,
          "scene": "tree-coin",
          "carry": "coin",
          "threat": "chase"
        },
        "note": "The leaves rustle. The monster hears you!"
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
        "context": "The monster heard the leaves! Put the coin in your bag and get ready to run.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.3,
          "scene": "tree-coin",
          "requires": [
            "held:coin"
          ],
          "money": 1,
          "carry": null
        },
        "note": "Your hands are free again."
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
        "context": "The sign says the cave gate needs a key. Take the key from the stone.",
        "move": {
          "kind": "interact",
          "pose": "take",
          "duration": 3.6,
          "gain": [
            "key"
          ]
        },
        "note": "Keep the key for the cave gate."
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
        "context": "The monster is behind you, but it cannot swim. Cross the river!",
        "move": {
          "kind": "swim",
          "pose": "swim",
          "duration": 4.6,
          "length": 350,
          "threat": "blocked"
        },
        "note": "The monster stays on the other bank. You are safe!"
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
        "context": "You are safe across the river. Use the vine to cross this gap.",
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
        "context": "You are thirsty after all that running. A ranger left drinking water on this rock.",
        "move": {
          "kind": "interact",
          "pose": "drink",
          "duration": 3.8
        },
        "note": "You have more energy now."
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
        "context": "You are hungry. Pick the ripe apple on the low branch.",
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
        "context": "The cave is still far away. There is a bike at the ranger station.",
        "move": {
          "kind": "ride",
          "pose": "bike",
          "duration": 4.5,
          "length": 360
        },
        "note": "Leave the bike at the next station."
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
        "context": "The bridge over the waterfall is broken. Use the jetpack at the station.",
        "move": {
          "kind": "fly",
          "pose": "fly",
          "duration": 4.5,
          "length": 350
        },
        "note": "You landed safely and left the jetpack at the landing station."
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
        "context": "The cave gate needs the key you took. Unlock it and go inside.",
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
        },
        "note": "You reached the cave!"
      }
    ],
    "intro": "A purple monster is on the trail! Find a way to the cave.",
    "goal": "Reach the cave",
    "result": "You crossed the river, left the monster behind and reached the cave!",
    "chase": true
  },
  {
    "name": "Crystal Cave",
    "subtitle": "Escape through the miner’s tunnel.",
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
        "context": "A miner waves from his hut. He can help you escape.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.6,
          "scene": "miner"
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
        "context": "The miner gives you a helmet for the dark tunnel.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.5,
          "gain": [
            "helmet"
          ],
          "scene": "miner"
        },
        "note": "The lamp will light the tunnel."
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
        "context": "The miner says the left cart goes to the exit. Choose it.",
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
        "context": "Sit in the cart you chose. The miner is ready to close the gate.",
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
        "context": "The miner opens the signal. Start the cart race to reach the tunnel before the monster.",
        "move": {
          "kind": "cart",
          "pose": "cart",
          "duration": 4.5,
          "scene": "carts",
          "length": 360,
          "requires": [
            "flag:seated"
          ],
          "threat": "blocked",
          "flag": "mineGate"
        },
        "note": "The mine gate closes behind the cart. The monster cannot follow!"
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
        "context": "The cart stops at a little ledge. You slip as you step out. There is a cushion below.",
        "move": {
          "kind": "fall",
          "pose": "jump",
          "duration": 4.1,
          "length": 210,
          "nearPrevious": true
        },
        "note": "The cushion saved you!"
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
        "context": "You landed safely, but you need a moment to rest. There is a mat nearby.",
        "move": {
          "kind": "interact",
          "pose": "crawl",
          "duration": 3.8,
          "endPose": "crawl",
          "nearPrevious": true
        },
        "note": "You feel better and can carry on."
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
        "context": "A puzzle blocks the exit. Put the star piece into the empty space.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 4,
          "flag": "puzzle",
          "scene": "puzzle-card"
        },
        "note": "The puzzle shows a star and 3:00."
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
        "context": "The puzzle shows a star. Copy it onto the card to unlock the clock.",
        "move": {
          "kind": "interact",
          "pose": "draw",
          "duration": 4.1,
          "gain": [
            "star"
          ],
          "scene": "puzzle-card",
          "requires": [
            "flag:puzzle"
          ]
        },
        "note": "Take the star card with you."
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
        "context": "Put the star card into the clock box. Set the clock to 3:00 to unlock the wood store.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4,
          "requires": [
            "star"
          ],
          "lose": [
            "star"
          ],
          "flag": "woodStore",
          "scene": "ladder-exit"
        },
        "note": "The box opens. You can use the wood to make a ladder."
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
        "context": "The wood store is open. Use the boards to make a ladder to the high exit.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4.7,
          "scene": "ladder-exit",
          "requires": [
            "flag:woodStore"
          ],
          "flag": "ladder"
        },
        "note": "The ladder is ready."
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
        "context": "Climb your ladder to the open exit.",
        "move": {
          "kind": "portal",
          "pose": "run",
          "duration": 3.8,
          "scene": "ladder-exit",
          "requires": [
            "flag:ladder"
          ],
          "climb": true
        },
        "note": "You are out of the mine!"
      }
    ],
    "intro": "The monster is following you into a mine. A miner can help you escape.",
    "goal": "Find the mine exit",
    "result": "You left the monster behind at the mine gate and found the exit!",
    "chase": true
  },
  {
    "name": "Forest Village",
    "subtitle": "Help the villagers and reach the ferry.",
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
        "context": "You are safe here. A friendly hedgehog is beside the village path.",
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
        "context": "The hedgehog greets you. Say hello!",
        "move": {
          "kind": "interact",
          "pose": "cheer",
          "duration": 3.4,
          "scene": "hedgehog"
        },
        "note": "It points you towards the village shop."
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
        "context": "You need a rope to tie the ferry at the dock. The shop sells one for two coins.",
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
          ],
          "scene": "shop"
        },
        "note": "The rope is in your backpack."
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
        "context": "Before leaving the shop, check your backpack. Is the rope there?",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.5,
          "requires": [
            "rope"
          ],
          "scene": "shop"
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
        "context": "A villager is looking after a rescued bird. Feed it with the seeds beside its cage.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.8,
          "scene": "bird",
          "flag": "fed",
          "money": 2
        },
        "note": "The bird is strong enough to fly. The villager gives you 2 coins."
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
        "context": "The bird has eaten. The villager asks you to open the cage and let it fly free.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4.1,
          "scene": "bird",
          "requires": [
            "flag:fed"
          ],
          "money": 3,
          "flag": "released"
        },
        "note": "The bird is free! The villager gives you 3 more coins."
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
        "context": "A farmer asks for an apple for his lunch. You have one in your bag.",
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
        },
        "note": "The farmer thanks you."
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
        "context": "The farmer gives you an explorer badge for helping.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.7,
          "scene": "reward",
          "gain": [
            "badge"
          ]
        },
        "note": "The badge is your pass through the village gate."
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
        "context": "Show the guard your explorer badge to pass the village gate.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4.1,
          "requires": [
            "badge"
          ],
          "flag": "guardPass"
        },
        "note": "The guard opens the gate and tells you the password: STAR."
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
        "context": "The wizard can tell you the way to the ferry. He asks for the password from the guard.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 4.2,
          "requires": [
            "badge",
            "flag:guardPass"
          ],
          "gain": [
            "map"
          ]
        },
        "note": "The wizard gives you a map."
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
        "context": "Read the map from the wizard. It shows your old home and the ferry.",
        "move": {
          "kind": "interact",
          "pose": "read",
          "duration": 3.8,
          "requires": [
            "map"
          ]
        },
        "note": "Follow the map: old home → ferry."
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
        "context": "You pass your childhood home. There is a photo of you as a baby.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 4
        },
        "note": "Follow the map to the ferry dock."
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
        "context": "The ferry costs three coins. Pay the boatman and use your rope to tie the boat at the castle dock.",
        "move": {
          "kind": "ferry",
          "pose": "idle",
          "duration": 5.2,
          "length": 350,
          "requires": [
            "money:3",
            "rope"
          ],
          "money": -3,
          "lose": [
            "rope"
          ]
        },
        "note": "You paid the boatman and tied the boat safely at the dock."
      }
    ],
    "intro": "You are safe in a village. Help the villagers, find the ferry, and get to the castle. Your pack has five coins and an apple.",
    "goal": "Reach the castle ferry",
    "result": "You helped the villagers, found the ferry and reached the castle!",
    "chase": false
  },
  {
    "name": "Magic Castle",
    "subtitle": "Open the magic door and complete the castle trials.",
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
        "context": "You hear a bell on the castle wall. It leads you to a magic door.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.5,
          "scene": "magicdoor"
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
        "context": "Look at the glowing door next to the bell.",
        "move": {
          "kind": "interact",
          "pose": "idle",
          "duration": 3.8,
          "scene": "magicdoor"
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
        "context": "The door has two symbols: STAR and a musical note. Think of a plan.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 3.7,
          "scene": "magicdoor"
        },
        "note": "Write STAR and sing a song."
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
        "context": "Write STAR on the paper beside the magic door.",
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
        "context": "You wrote STAR. Sing to open the door and go inside.",
        "move": {
          "kind": "portal",
          "pose": "sing",
          "duration": 4.2,
          "scene": "magicdoor",
          "requires": [
            "word"
          ],
          "threat": "blocked",
          "flag": "magicDoor"
        },
        "note": "The door closes behind you. The monster is outside!"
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
        "context": "You are safe inside. The wizard shows you how to grow a plant with a wand.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 4.4,
          "scene": "wizard",
          "gain": [
            "wand"
          ]
        },
        "note": "He gives you the wand to try it."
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
        "context": "You learnt the first magic trick. The wizard gives you a hat and a cloak.",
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
        },
        "note": "You are ready for the magic trials."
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
        "context": "A high ledge blocks the way. Use your wand to grow a plant and climb over it.",
        "move": {
          "kind": "grow",
          "pose": "idle",
          "duration": 4.9,
          "requires": [
            "wand"
          ],
          "flag": "plant"
        },
        "note": "The plant helps you reach the next trial."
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
        "context": "Two levers open different paths. Remember the STAR on the door and pull the star lever.",
        "move": {
          "kind": "interact",
          "pose": "think",
          "duration": 4,
          "requires": [
            "word",
            "flag:plant"
          ],
          "flag": "trials"
        },
        "note": "The star lever opens the path to the safe house."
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
        "context": "The magic trials are over. You need a rest.",
        "move": {
          "kind": "interact",
          "pose": "crouch",
          "duration": 3.7
        },
        "note": "The wizard’s safe house is just ahead."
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
        "context": "You arrive at the wizard’s safe house. A sleeping bag is ready.",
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
        "context": "It is evening. You are safe at the house. Get into the sleeping bag.",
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
        "context": "Morning comes. Wake up in the same sleeping bag.",
        "move": {
          "kind": "interact",
          "pose": "wake",
          "duration": 4,
          "scene": "rest"
        },
        "note": "The wizard is waiting with your reward."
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
        "context": "The wizard rewards you for finishing the magic trials.",
        "move": {
          "kind": "interact",
          "pose": "trophy",
          "duration": 4.1,
          "gain": [
            "trophy"
          ],
          "endPose": "trophy",
          "requires": [
            "flag:trials"
          ]
        },
        "note": "You won the trophy!"
      }
    ],
    "intro": "A monster follows you to a castle. Open the magic door, close it behind you and complete the wizard’s trials.",
    "goal": "Reach the wizard’s trophy",
    "result": "You shut the monster outside and completed all the wizard’s trials!",
    "chase": true
  }
];
