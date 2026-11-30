// Research only; no exact reproduction or physical/function claim.
const dragonStudies=[
  {
    "id": "dragon-minicar-study",
    "sheets": [
      {
        "material": {
          "front": "#B44848",
          "back": "#E6D3A7",
          "widthMm": 150,
          "heightMm": 150,
          "thicknessMm": 0.1,
          "thicknessAssumed": true
        },
        "regions": [
          {
            "tags": {},
            "vertices": [
              [
                -1,
                0,
                0
              ],
              [
                0,
                0,
                1
              ],
              [
                1,
                0,
                0
              ],
              [
                0,
                0,
                -1
              ]
            ]
          }
        ]
      }
    ],
    "steps": [
      {
        "kind": "fold-rear",
        "ko": "뒤쪽 끝을 안으로 접기",
        "en": "Fold the rear tip inward",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                0,
                0,
                1
              ],
              "offset": 0.72
            },
            "axis": [
              [
                -1,
                0,
                0.72
              ],
              [
                1,
                0,
                0.72
              ]
            ],
            "degrees": -180,
            "reverseOrder": true,
            "tag": {
              "rearTip": true
            }
          }
        ]
      },
      {
        "kind": "wing-tip",
        "ko": "왼쪽 날개 끝을 접기",
        "en": "Fold the left wing tip",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                -1,
                0,
                0
              ],
              "offset": 0.82
            },
            "axis": [
              [
                -0.82,
                0,
                -1
              ],
              [
                -0.82,
                0,
                1
              ]
            ],
            "degrees": -180,
            "reverseOrder": true,
            "tag": {
              "leftTip": true
            }
          }
        ]
      },
      {
        "kind": "wing-tip",
        "ko": "오른쪽 날개 끝을 접기",
        "en": "Fold the right wing tip",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                1,
                0,
                0
              ],
              "offset": 0.82
            },
            "axis": [
              [
                0.82,
                0,
                -1
              ],
              [
                0.82,
                0,
                1
              ]
            ],
            "degrees": 180,
            "reverseOrder": true,
            "tag": {
              "rightTip": true
            }
          }
        ]
      },
      {
        "kind": "wing-shape",
        "ko": "왼쪽 날개를 살짝 세우기",
        "en": "Raise the left wing",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                -1,
                0,
                0
              ],
              "offset": 0.44
            },
            "axis": [
              [
                -0.44,
                0,
                -1
              ],
              [
                -0.44,
                0,
                1
              ]
            ],
            "degrees": -22,
            "rotateStackNormal": true,
            "tag": {
              "leftWing": true
            }
          }
        ]
      },
      {
        "kind": "wing-shape",
        "ko": "오른쪽 날개를 살짝 세우기",
        "en": "Raise the right wing",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                1,
                0,
                0
              ],
              "offset": 0.44
            },
            "axis": [
              [
                0.44,
                0,
                -1
              ],
              [
                0.44,
                0,
                1
              ]
            ],
            "degrees": 22,
            "rotateStackNormal": true,
            "tag": {
              "rightWing": true
            }
          }
        ]
      }
    ]
  },
  {
    "id": "dragon-transform-study",
    "sheets": [
      {
        "material": {
          "front": "#B44848",
          "back": "#E6D3A7",
          "widthMm": 150,
          "heightMm": 150,
          "thicknessMm": 0.1,
          "thicknessAssumed": true
        },
        "regions": [
          {
            "tags": {},
            "vertices": [
              [
                -1,
                0,
                0
              ],
              [
                0,
                0,
                1
              ],
              [
                1,
                0,
                0
              ],
              [
                0,
                0,
                -1
              ]
            ]
          }
        ]
      }
    ],
    "steps": [
      {
        "kind": "fold-rear",
        "ko": "뒤쪽 끝을 안으로 접기",
        "en": "Fold the rear tip inward",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                0,
                0,
                1
              ],
              "offset": 0.72
            },
            "axis": [
              [
                -1,
                0,
                0.72
              ],
              [
                1,
                0,
                0.72
              ]
            ],
            "degrees": -180,
            "reverseOrder": true,
            "tag": {
              "rearTip": true
            }
          }
        ]
      },
      {
        "kind": "wing-tip",
        "ko": "왼쪽 날개 끝을 접기",
        "en": "Fold the left wing tip",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                -1,
                0,
                0
              ],
              "offset": 0.82
            },
            "axis": [
              [
                -0.82,
                0,
                -1
              ],
              [
                -0.82,
                0,
                1
              ]
            ],
            "degrees": -180,
            "reverseOrder": true,
            "tag": {
              "leftTip": true
            }
          }
        ]
      },
      {
        "kind": "wing-tip",
        "ko": "오른쪽 날개 끝을 접기",
        "en": "Fold the right wing tip",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                1,
                0,
                0
              ],
              "offset": 0.82
            },
            "axis": [
              [
                0.82,
                0,
                -1
              ],
              [
                0.82,
                0,
                1
              ]
            ],
            "degrees": 180,
            "reverseOrder": true,
            "tag": {
              "rightTip": true
            }
          }
        ]
      },
      {
        "kind": "wing-shape",
        "ko": "왼쪽 날개를 살짝 세우기",
        "en": "Raise the left wing",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                -1,
                0,
                0
              ],
              "offset": 0.44
            },
            "axis": [
              [
                -0.44,
                0,
                -1
              ],
              [
                -0.44,
                0,
                1
              ]
            ],
            "degrees": -22,
            "rotateStackNormal": true,
            "tag": {
              "leftWing": true
            }
          }
        ]
      },
      {
        "kind": "wing-shape",
        "ko": "오른쪽 날개를 살짝 세우기",
        "en": "Raise the right wing",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                1,
                0,
                0
              ],
              "offset": 0.44
            },
            "axis": [
              [
                0.44,
                0,
                -1
              ],
              [
                0.44,
                0,
                1
              ]
            ],
            "degrees": 22,
            "rotateStackNormal": true,
            "tag": {
              "rightWing": true
            }
          }
        ]
      },
      {
        "kind": "raise-neck",
        "ko": "앞쪽 뾰족한 부분을 세우기",
        "en": "Raise the neck",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                0,
                0,
                -1
              ],
              "offset": 0.68
            },
            "axis": [
              [
                -1,
                0,
                -0.68
              ],
              [
                1,
                0,
                -0.68
              ]
            ],
            "degrees": 55,
            "rotateStackNormal": true,
            "tag": {
              "neck": true
            }
          }
        ]
      },
      {
        "kind": "bend-head",
        "ko": "목 끝을 앞으로 꺾기",
        "en": "Bend the head",
        "actions": [
          {
            "select": {
              "neck": true
            },
            "plane": {
              "normal": [
                0,
                0.8191520442889918,
                -0.5735764363510462
              ],
              "offset": 0.5900319767187114
            },
            "axis": [
              [
                -1,
                0.16383040885779837,
                -0.7947152872702092
              ],
              [
                1,
                0.16383040885779837,
                -0.7947152872702092
              ]
            ],
            "degrees": -75,
            "rotateStackNormal": true,
            "tag": {
              "head": true
            }
          }
        ]
      },
      {
        "kind": "raise-tail",
        "ko": "뒤쪽 끝을 세우기",
        "en": "Raise the tail",
        "actions": [
          {
            "select": {},
            "plane": {
              "normal": [
                0,
                0,
                1
              ],
              "offset": 0.6
            },
            "axis": [
              [
                -1,
                0,
                0.6
              ],
              [
                1,
                0,
                0.6
              ]
            ],
            "degrees": -35,
            "rotateStackNormal": true,
            "tag": {
              "tail": true
            }
          }
        ]
      }
    ]
  }
];
const dragonStudyCatalog=[
  {
    "id": "dragon-minicar-study",
    "category": "origami",
    "group": "minicars",
    "ko": "드래곤 미니카 구조 연구",
    "en": "Dragon minicar structure study",
    "level": 2,
    "status": "trial",
    "engineOnly": true,
    "featured": false,
    "steps": 5,
    "goalKo": "참고 작품의 외형에서 착안한 독립 접기 구조 연구. 원본 접기 순서 및 주행 기능 미검증.",
    "goalEn": "Unverified independent engineering study, not a reproduction or released craft.",
    "materialsKo": "15×15cm 양면 단색 종이 한 장",
    "materialsEn": "One 15 cm square sheet",
    "quality": "geometry-tested",
    "physical": "not-tested",
    "rights": "pending",
    "functionStatus": "not-tested"
  },
  {
    "id": "dragon-transform-study",
    "category": "origami",
    "group": "dinosaurs",
    "ko": "드래곤 변형 연구",
    "en": "Dragon transformation study",
    "level": 2,
    "status": "trial",
    "engineOnly": true,
    "featured": false,
    "steps": 8,
    "goalKo": "미니카 연구 모델에서 목·머리·꼬리를 추가 접기하는 비공개 연구 후보.",
    "goalEn": "Unverified independent engineering study, not a reproduction or released craft.",
    "materialsKo": "15×15cm 양면 단색 종이 한 장",
    "materialsEn": "One 15 cm square sheet",
    "quality": "geometry-tested",
    "physical": "not-tested",
    "rights": "pending",
    "functionStatus": "not-tested"
  }
];
export {dragonStudies,dragonStudyCatalog};
