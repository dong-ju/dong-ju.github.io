// A recipe contains material, initial regions and data-only hinge commands.
const W=210/297,K=Math.SQRT2-1,B=.12;
const action=(select,axis,degrees,extra={})=>({select,axis,degrees,...extra});
const zaxis=[[0,0,0],[0,0,1]];
const corner=(s,k)=>action({side:s},[[0,0,0],[s*k,0,1]],s*180,{plane:{normal:[s,0,-k],offset:0},stack:"top",reverseOrder:true});
const wing=s=>action({side:s},[[0,B,0],[0,B,1]],-s*85,{plane:{normal:[0,1,0],offset:B},tag:{wing:true},stack:"top",rotateStackNormal:true});
const step=(kind,ko,en,actions)=>({kind,ko,en,actions});
export const dartRecipe={id:"parallel-dart",sheets:[{material:{front:"#528EB5",back:"#F5E6CD",widthMm:210,heightMm:297,thicknessMm:.1,thicknessAssumed:true},regions:[
{tags:{side:-1},vertices:[[-W,0,0],[-W,0,2],[0,0,2],[0,0,0]]},
{tags:{side:1},vertices:[[0,0,0],[0,0,2],[W,0,2],[W,0,0]]}
]}],steps:[
step("crease-fold","가운데 반 접기","Fold center",[action({side:1},zaxis,180,{reverseOrder:true})]),
step("unfold","가운데 펼치기","Unfold",[action({side:1},zaxis,-180,{reverseOrder:true})]),
step("align-corner","왼쪽 모서리 접기","Fold left corner",[corner(-1,1)]),
step("align-corner","오른쪽 모서리 접기","Fold right corner",[corner(1,1)]),
step("fold-layer-stack","왼쪽을 한 번 더 접기","Narrow left side",[corner(-1,K)]),
step("fold-layer-stack","오른쪽을 한 번 더 접기","Narrow right side",[corner(1,K)]),
step("close-body","몸체를 세우기","Close fuselage",[-1,1].map(s=>action({side:s},zaxis,s*90,{rotateStackNormal:true}))),
step("open-wing","왼쪽 날개 펼치기","Open left wing",[wing(-1)]),
step("open-wing","오른쪽 날개 펼치기","Open right wing",[wing(1)])
]};
// Independent data-only recipe to test reuse: traditional triangular corner fold.
// Not a new released craft.
export const creaseRecipe={id:"engine-crease-test",sheets:[{material:{front:"#91B4A0",back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true},regions:[{tags:{},vertices:[[-1,0,-1],[-1,0,1],[1,0,1],[1,0,-1]]}]}],steps:[
step("align-corner","모서리 접기","Fold corner",[action({},[[0,0,-1],[1,0,0]],180,{plane:{normal:[1,0,-1],offset:1},tag:{flap:true},reverseOrder:true})]),
step("unfold","펼치기","Unfold",[action({flap:true},[[0,0,-1],[1,0,0]],-180,{reverseOrder:true})])
]};

export const dartPresentation=[
 {kind:"crease-fold",focus:"right-half",view:"overhead-oblique",fixed:"left-half",target:"left edge"},
 {kind:"unfold",focus:"right-half",view:"overhead-oblique",fixed:"left-half",target:"original sheet"},
 {kind:"align-corner",focus:"left-corner",view:"overhead-oblique",fixed:"sheet",target:"center crease"},
 {kind:"align-corner",focus:"right-corner",view:"overhead-oblique",fixed:"sheet",target:"center crease"},
 {kind:"fold-layer-stack",focus:"left-nose",view:"overhead-oblique",fixed:"body",target:"center crease"},
 {kind:"fold-layer-stack",focus:"right-nose",view:"overhead-oblique",fixed:"body",target:"center crease"},
 {kind:"close-body",focus:"both-halves",view:"side-oblique",fixed:"center hinge",target:"matching halves"},
 {kind:"open-wing",focus:"left-wing",view:"side-oblique",fixed:"fuselage",target:"left wing hinge"},
 {kind:"open-wing",focus:"right-wing",view:"side-oblique",fixed:"fuselage",target:"right wing hinge",cameraRange:{az:[.35,.5,.7,.9],el:[.48,.64,.8,.96]}}
];

export const dartVisual={initialCrease:{axis:0,value:0,firstStep:0,unfoldStep:1},stackGroup:{tag:"side",fromStep:6,axis:0}};

// Authoring shorthand for flat corner folds. Converts paper-local 2D crease data to world hinge commands.
const flatRecipe=spec=>({id:spec.id,sheets:[{material:{...spec.material,thicknessMm:.1,thicknessAssumed:true},regions:[{tags:{},vertices:[...spec.paper].reverse().map(([x,z])=>[x,0,z])}]}],steps:spec.steps.map(o=>{const [x,z]=o.a,[X,Z]=o.b,normal=[-o.side*(Z-z),0,o.side*(X-x)];return step("align-corner",o.ko,o.en,[action({},[[x,0,z],[X,0,Z]],-o.side*180,{plane:{normal,offset:normal[0]*x+normal[2]*z},reverseOrder:true})])})});
export const flatRecipes=[
{
  "id": "dog-face",
  "material": {
    "front": "#D4A06A",
    "back": "#F5E5CF",
    "size": "15×15cm",
    "widthMm": 150,
    "heightMm": 150
  },
  "paper": [
    [
      -1,
      -1
    ],
    [
      1,
      -1
    ],
    [
      1,
      1
    ],
    [
      -1,
      1
    ]
  ],
  "steps": [
    {
      "a": [
        -1,
        -1
      ],
      "b": [
        1,
        1
      ],
      "side": 1,
      "ko": "대각선으로 반 접기",
      "en": "Fold diagonally in half"
    },
    {
      "a": [
        -0.4,
        -1
      ],
      "b": [
        -0.2,
        1
      ],
      "side": 1,
      "ko": "왼쪽 귀 접기",
      "en": "Fold the left ear"
    },
    {
      "a": [
        1,
        0.4
      ],
      "b": [
        3,
        0.6
      ],
      "side": 1,
      "ko": "오른쪽 귀 접기",
      "en": "Fold the right ear"
    },
    {
      "a": [
        0.6,
        -1
      ],
      "b": [
        2.6,
        1
      ],
      "side": -1,
      "ko": "아래 꼭짓점 접기",
      "en": "Fold the bottom point"
    }
  ]
},
  {
    "id": "tulip-basic",
    "material": {
      "front": "#db8b9d",
      "back": "#F5E6CD",
      "size": "15×15cm"
    },
    "paper": [
      [
        0,
        -1
      ],
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        -1,
        0
      ]
    ],
    "steps": [
      {
        "a": [
          -1,
          0
        ],
        "b": [
          1,
          0
        ],
        "side": 1,
        "ko": "아래 꼭짓점을 위로 접기",
        "en": "Fold the bottom point up"
      },
      {
        "a": [
          -0.74,
          -0.43
        ],
        "b": [
          -1.6,
          -0.95
        ],
        "side": -1,
        "ko": "왼쪽 꽃잎 접기",
        "en": "Fold the left petal up"
      },
      {
        "a": [
          0.74,
          -0.43
        ],
        "b": [
          -0.12,
          0.09000000000000002
        ],
        "side": -1,
        "ko": "오른쪽 꽃잎 접기",
        "en": "Fold the right petal up"
      }
    ]
  },
  {
    "id": "envelope-pocket",
    "material": {
      "front": "#86aa9a",
      "back": "#F5E6CD",
      "size": "20×20cm"
    },
    "paper": [
      [
        0,
        -1
      ],
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        -1,
        0
      ]
    ],
    "steps": [
      {
        "a": [
          -0.43999999999999995,
          0
        ],
        "b": [
          -0.43999999999999995,
          -1.12
        ],
        "side": -1,
        "ko": "왼쪽 끝 접기",
        "en": "Fold the left corner"
      },
      {
        "a": [
          0.43999999999999995,
          0
        ],
        "b": [
          0.43999999999999995,
          1.12
        ],
        "side": -1,
        "ko": "오른쪽 끝 접기",
        "en": "Fold the right corner"
      },
      {
        "a": [
          0,
          0.39
        ],
        "b": [
          -1.22,
          0.39
        ],
        "side": -1,
        "ko": "아래쪽을 올려 접기",
        "en": "Fold the bottom flap up"
      },
      {
        "a": [
          0,
          -0.32000000000000006
        ],
        "b": [
          1.3599999999999999,
          -0.32000000000000006
        ],
        "side": -1,
        "ko": "윗면을 내려 덮기",
        "en": "Fold the top flap down"
      }
    ]
  }
].map(flatRecipe);
