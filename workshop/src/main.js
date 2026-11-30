import React,{useState,useEffect,useMemo,useRef} from "react";
import {createRoot} from "react-dom/client";
// Generated standalone runtime. Canonical UI source: main.tsx. Local modules embedded to prevent mixed cached versions.
const {categories,recipes}=(()=>{
// v0.17: all original recipes retained; decorative paper artwork hidden.
// v0.37: linked hinge engine test stays in research lab.
// Research models remain excluded from finished craft counts.
// Research models remain excluded from finished craft counts.
// Research models remain excluded from finished craft counts.
// Research models remain excluded from finished craft counts.
const categories=[
  {
    "id": "origami",
    "ko": "종이접기",
    "en": "Origami",
    "icon": "paper",
    "color": "#DCE9D9",
    "recipes": [
      {
        "id": "parallel-dart",
        "category": "origami",
        "group": "planes",
        "ko": "평행 날개 다트 비행기",
        "en": "Parallel-wing dart",
        "level": 2,
        "status": "trial",
        "featured": true,
        "goalKo": "두꺼운 앞부분과 평행 날개 접기선, 약 5° 상반각을 적용한 비행 후보. 기본 다트와 실측 비교 예정.",
        "goalEn": "A flight candidate with a reinforced nose, parallel wing hinges and about 5° dihedral; comparison against a basic dart is pending.",
        "functionStatus": "not-tested",
        "functionNote": "기본 다트와 비행거리·체공시간·직진성을 비교",
        "functionNoteEn": "Compare flight distance, time aloft and straightness against the basic dart.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "image": "assets/parallel-dart.svg",
        "player": "parallel-dart-make.html",
        "steps": 9,
        "materialsKo": "A4 80g/㎡ 종이 한 장",
        "materialsEn": "One A4 80 gsm sheet"
      },
      {
        "id": "sailboat-basic",
        "category": "origami",
        "group": "boats",
        "ko": "한 장 돛단배",
        "en": "One-sheet sailboat",
        "level": 1,
        "status": "trial",
        "featured": false,
        "goalKo": "색종이 한 장으로 돛과 선체의 윤곽을 만드는 납작한 돛단배. 물에 띄우는 배는 아니에요.",
        "goalEn": "A flat sailboat with a sail and hull silhouette; not a floating boat.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "foldAsset": "sailboat-basic",
        "player": "fold-make.html?id=sailboat-basic",
        "steps": 4,
        "materialsKo": "종이 한 장 (15×15cm)",
        "materialsEn": "One sheet (15×15cm)",
        "engineOnly": true,
        "functionStatus": "not-implemented",
        "functionNote": "물에 띄울 수 있는 선체 없음"
      },
      {
        "id": "tulip-basic",
        "category": "origami",
        "group": "flowers",
        "ko": "튤립 꽃송이",
        "en": "Tulip blossom",
        "level": 1,
        "status": "trial",
        "featured": true,
        "goalKo": "종이 한 장으로 세 꽃잎이 드러나는 튤립 꽃송이를 접어요.",
        "goalEn": "A one-sheet tulip blossom with three petals.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "foldAsset": "tulip-basic",
        "player": "fold-make.html?id=tulip-basic",
        "steps": 3,
        "materialsKo": "종이 한 장 (15×15cm)",
        "materialsEn": "One sheet (15×15cm)",
        "functionStatus": "not-tested",
        "functionNote": "꽃송이 형태 및 꽃다발·장식 활용 확인"
      },
      {
        "id": "paper-hat",
        "category": "origami",
        "group": "decor",
        "ko": "종이 모자",
        "en": "Paper hat",
        "level": 1,
        "status": "trial",
        "featured": true,
        "goalKo": "직사각형 종이로 삼각 모자와 양쪽 챙을 접어요. 착용할 때에는 머리 크기에 맞는 큰 종이가 필요해요.",
        "goalEn": "Fold a triangular hat with two brim flaps; use larger paper to wear it.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "foldAsset": "paper-hat",
        "player": "fold-make.html?id=paper-hat",
        "steps": 7,
        "materialsKo": "종이 한 장 (20×28cm)",
        "materialsEn": "One sheet (20×28cm)",
        "functionStatus": "not-tested",
        "functionNote": "챙을 벌려 실제 착용 확인"
      },
      {
        "id": "envelope-pocket",
        "category": "origami",
        "group": "gifts",
        "ko": "종이 편지 봉투",
        "en": "Paper letter envelope",
        "level": 1,
        "status": "trial",
        "featured": true,
        "goalKo": "한 장으로 작은 편지를 담는 봉투 모양. 접착이나 잠금 없이 접는 형태이며 보관 강도는 미검증이에요.",
        "goalEn": "A one-sheet envelope shape for a note; no glue or locking closure.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "foldAsset": "envelope-pocket",
        "player": "fold-make.html?id=envelope-pocket",
        "steps": 4,
        "materialsKo": "종이 한 장 (20×20cm)",
        "materialsEn": "One sheet (20×20cm)",
        "functionStatus": "not-tested",
        "functionNote": "편지를 넣고 꺼낼 수 있는 주머니 확인"
      },
      {
        "id": "mini-car-flat",
        "category": "origami",
        "group": "minicars",
        "ko": "종이 미니카 모형",
        "en": "Folded mini car model",
        "level": 2,
        "status": "trial",
        "featured": false,
        "goalKo": "종이 모서리를 접어 지붕과 두 바퀴의 윤곽을 만드는 납작한 자동차. 바퀴가 실제로 굴러가는 모형은 아니에요.",
        "goalEn": "A flat car with a roof and two folded wheel shapes; it does not roll.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "foldAsset": "mini-car-flat",
        "player": "fold-make.html?id=mini-car-flat",
        "steps": 6,
        "materialsKo": "종이 한 장 (15×15cm)",
        "materialsEn": "One sheet (15×15cm)",
        "engineOnly": true,
        "functionStatus": "not-implemented",
        "functionNote": "실제 놀이·주행 구조 없음"
      },
      {
        "id": "delta-wing",
        "category": "origami",
        "group": "planes",
        "ko": "삼각 날개 비행체",
        "en": "Delta-wing paper model",
        "level": 2,
        "status": "trial",
        "featured": false,
        "goalKo": "삼각 날개와 가운데 접힘이 있는 종이 비행체 모형. 실제 비행 성능은 검증 전이에요.",
        "goalEn": "A delta-wing paper model with a central ridge; flight untested.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "foldAsset": "delta-wing",
        "player": "fold-make.html?id=delta-wing",
        "steps": 5,
        "materialsKo": "종이 한 장 (A4)",
        "materialsEn": "One sheet (A4)",
        "engineOnly": true,
        "functionStatus": "not-implemented",
        "functionNote": "날개와 몸체의 비행 기능 미구현"
      },
      {
        "id": "wave-screen",
        "category": "origami",
        "ko": "파동 — 접이식 종이 조형",
        "en": "Wave — folded paper sculpture",
        "level": 2,
        "status": "trial",
        "featured": true,
        "goalKo": "종이 한 장의 반복 주름만으로 빛과 그림자가 생기는 자립형 조형을 연구합니다.",
        "goalEn": "A single-sheet pleated sculpture exploring light, shadow and self-support.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "image": "assets/wave-complete.svg",
        "player": "wave-make.html",
        "steps": 8,
        "materialsKo": "240×120mm 종이 한 장",
        "materialsEn": "One 240×120 mm sheet",
        "functionStatus": "not-tested",
        "functionNote": "자립 및 전시 가능성 확인"
      },
      {
        "id": "plane",
        "category": "origami",
        "ko": "종이비행기",
        "en": "Paper airplane",
        "level": 1,
        "status": "trial",
        "rights": "pending",
        "physical": "not-tested",
        "quality": "unreviewed",
        "artStatus": "model-derived",
        "functionStatus": "not-tested",
        "functionNote": "직접 날려 안정적인 활공 확인"
      },
      {
        "id": "origami-005",
        "category": "origami",
        "ko": "바람을 담은 돛단배",
        "en": "Wind sailboat",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "단색 종이만으로 선체와 돛의 구조가 읽히는 입체 모형",
        "goalEn": "A sculptural hull and sails readable in plain paper",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "origami-007",
        "category": "origami",
        "ko": "기하학적 수납 상자",
        "en": "Geometric keepsake box",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "뚜껑과 내부 공간을 갖춘 정교한 종이 수납함",
        "goalEn": "A precise folded box with a lid and interior",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "origami-009",
        "category": "origami",
        "ko": "날개를 펼친 학",
        "en": "Crane with outstretched wings",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "목·몸통·날개의 비례가 살아 있는 전시용 입체 작품",
        "goalEn": "A display sculpture with balanced neck, body and wings",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "origami-010",
        "category": "origami",
        "ko": "백합 꽃다발",
        "en": "Folded lily bouquet",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "꽃잎 곡면과 줄기가 어우러진 선물용 꽃다발",
        "goalEn": "A gift bouquet with shaped petals and stems",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "linked-pleat-test",
        "category": "origami",
        "group": "geometry",
        "ko": "연동 주름 엔진 실험",
        "en": "Linked pleat engine experiment",
        "level": 2,
        "status": "trial",
        "engineOnly": true,
        "featured": false,
        "steps": 2,
        "goalKo": "종이 한 장의 두 접기 축이 연결된 상태에서 동시에 접고 펼치는 공통 엔진 시험. 완성 작품이 아닙니다.",
        "goalEn": "A common-engine test of two linked hinges; not a finished craft.",
        "materialsKo": "180×60mm 종이 한 장",
        "materialsEn": "One 180×60 mm sheet",
        "quality": "unreviewed",
        "physical": "not-tested",
        "rights": "pending",
        "functionStatus": "engine-test"
      },
      {
        "id": "inside-reverse-test",
        "category": "origami",
        "group": "geometry",
        "ko": "안쪽 역접기 엔진 실험",
        "en": "Inside reverse fold experiment",
        "level": 2,
        "status": "trial",
        "engineOnly": true,
        "featured": false,
        "steps": 3,
        "goalKo": "한 장의 종이에서 접기 축을 연동해 끝부분의 겹침 위치를 바꾸는 엔진 시험. 완성 작품이 아닙니다.",
        "goalEn": "Rigid-sheet reverse fold research, not a finished craft.",
        "materialsKo": "직사각형 종이 한 장",
        "materialsEn": "One rectangular sheet",
        "quality": "unreviewed",
        "physical": "not-tested",
        "rights": "pending",
        "functionStatus": "engine-test"
      },
      {
        "id": "outside-reverse-test",
        "category": "origami",
        "group": "geometry",
        "ko": "바깥쪽 역접기 엔진 실험",
        "en": "Outside reverse fold experiment",
        "level": 2,
        "status": "trial",
        "engineOnly": true,
        "featured": false,
        "steps": 3,
        "goalKo": "한 장의 종이에서 접기 축을 연동해 끝부분의 겹침 위치를 바꾸는 엔진 시험. 완성 작품이 아닙니다.",
        "goalEn": "Rigid-sheet reverse fold research, not a finished craft.",
        "materialsKo": "직사각형 종이 한 장",
        "materialsEn": "One rectangular sheet",
        "quality": "unreviewed",
        "physical": "not-tested",
        "rights": "pending",
        "functionStatus": "engine-test"
      },
      {
        "id": "waterbomb-pocket-test",
        "category": "origami",
        "group": "geometry",
        "ko": "포켓 열기·눌러 접기 엔진 실험",
        "en": "Pocket opening and collapse experiment",
        "level": 2,
        "status": "trial",
        "engineOnly": true,
        "featured": false,
        "steps": 3,
        "goalKo": "정사각형 종이의 여섯 면을 연동하여 삼각 기본형을 만들고 벌린 뒤 다시 눌러 접는 시험. 완성 작품이 아닙니다.",
        "goalEn": "A symmetric six-panel waterbomb base motion test, not a finished craft.",
        "materialsKo": "정사각형 종이 한 장",
        "materialsEn": "One square sheet",
        "quality": "unreviewed",
        "physical": "not-tested",
        "rights": "pending",
        "functionStatus": "engine-test"
      },
      {
        "id": "paper-insert-test",
        "category": "origami",
        "group": "geometry",
        "ko": "종이 끼우기·조립 엔진 실험",
        "en": "Paper insertion experiment",
        "level": 2,
        "status": "trial",
        "engineOnly": true,
        "featured": false,
        "steps": 3,
        "goalKo": "두 장의 종이 중 한 장으로 열린 공간을 만들고 나머지 종이를 끼우는 엔진 시험. 고정되거나 잠기는 완성 작품은 아닙니다.",
        "goalEn": "Two separate sheets, straight insertion into an open channel; not a locked craft.",
        "materialsKo": "직사각형 종이 두 장",
        "materialsEn": "Two rectangular sheets",
        "quality": "unreviewed",
        "physical": "not-tested",
        "rights": "pending",
        "functionStatus": "engine-test"
      },
      {
        "id": "paper-retention-test",
        "category": "origami",
        "group": "geometry",
        "ko": "종이 삽입·이탈 방지 실험",
        "en": "Paper insertion and directional retention",
        "level": 2,
        "status": "trial",
        "engineOnly": true,
        "featured": false,
        "steps": 6,
        "goalKo": "접힌 날개가 삽입된 종이의 직선 이탈 경로를 막고, 다시 열면 빠지는지 검증하는 연구 모델입니다. 모든 방향의 잠금이나 실제 유지력을 검증한 작품은 아닙니다.",
        "goalEn": "A folded flap blocks the specified straight extraction path, not a proven physical lock.",
        "materialsKo": "종이 두 장",
        "materialsEn": "Two paper sheets",
        "quality": "unreviewed",
        "physical": "not-tested",
        "rights": "pending",
        "functionStatus": "engine-test"
      }
    ]
  },
  {
    "id": "papercraft",
    "ko": "종이 모형",
    "en": "Paper models",
    "icon": "cube",
    "color": "#DDE9EF",
    "recipes": [
      {
        "id": "papercraft-008",
        "category": "papercraft",
        "ko": "해안의 등대",
        "en": "Coastal lighthouse",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "창과 난간, 등대 몸체의 입체 전개 구조",
        "goalEn": "A paper tower with windows and gallery details",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "papercraft-009",
        "category": "papercraft",
        "ko": "궤도 관측 기지",
        "en": "Orbital observatory",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "모듈 연결과 태양전지 날개를 갖춘 우주 모형",
        "goalEn": "Modular space model with solar wings",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "papercraft-010",
        "category": "papercraft",
        "ko": "초식 공룡 입체 조형",
        "en": "Sculptural herbivore dinosaur",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "다리·꼬리·목의 입체 구조와 균형",
        "goalEn": "Balanced volume in legs, tail and neck",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "cutting",
    "ko": "종이 오리기",
    "en": "Paper cutting",
    "icon": "cut",
    "color": "#F4E3D6",
    "recipes": [
      {
        "id": "moonlit-forest",
        "category": "cutting",
        "ko": "달빛 숲 — 입체 종이 조형",
        "en": "Moonlit Forest — paper relief",
        "level": 4,
        "status": "trial",
        "featured": false,
        "goalKo": "달과 나무의 실루엣을 겹쳐 깊이를 만드는 5층 종이 조형. 인테리어·선물용 독립 작품.",
        "goalEn": "Five-layer paper relief with moon and forest silhouettes, designed for display and gifting.",
        "quality": "unreviewed",
        "rights": "pending",
        "physical": "not-tested",
        "artStatus": "model-derived",
        "image": "assets/moonlit-forest.svg",
        "player": "moonlit-make.html",
        "print": "moonlit-print.html",
        "steps": 28,
        "materialsKo": "160×160mm 색지 5장(200–300g/㎡), 지름 32mm 달 색지 1개, 10mm 두께 간격재 16개, 풀, 자, 절단 도구 및 매트",
        "materialsEn": "Five 160×160 mm cardstock sheets (200–300 gsm), one 32 mm paper moon, sixteen 10 mm thick spacers, glue, ruler, cutting tool and mat"
      },
      {
        "id": "cutting-007",
        "category": "cutting",
        "ko": "육각 눈꽃 모빌",
        "en": "Hexagonal snowflake mobile",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "회전 대칭의 섬세한 절단과 공간 장식",
        "goalEn": "Fine rotational symmetry in a hanging ornament",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "cutting-009",
        "category": "cutting",
        "ko": "겹겹이 깊어지는 숲",
        "en": "Layered forest shadow box",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "여러 겹 종이 실루엣으로 깊이와 빛을 설계",
        "goalEn": "Layered silhouettes with light and depth",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "cutting-010",
        "category": "cutting",
        "ko": "기하학 창살 장식",
        "en": "Geometric lattice window",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "반복·대칭과 음각 공간을 활용한 장식 패널",
        "goalEn": "Decorative negative space and repeating symmetry",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "paperdecor",
    "ko": "종이 꾸미기",
    "en": "Paper art",
    "icon": "flower",
    "color": "#EEDDE7",
    "recipes": [
      {
        "id": "paperdecor-006",
        "category": "paperdecor",
        "ko": "꽃이 피어나는 팝업 카드",
        "en": "Blooming pop-up card",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "카드를 열면 꽃잎이 입체적으로 펼쳐지는 구조",
        "goalEn": "Petals unfold into volume as the card opens",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "paperdecor-009",
        "category": "paperdecor",
        "ko": "접히는 비밀 정원",
        "en": "Folding secret garden",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "여러 팝업 구조가 한 장면으로 연결되는 정원",
        "goalEn": "Multiple pop-up mechanisms form a garden scene",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "paperdecor-010",
        "category": "paperdecor",
        "ko": "종이 띠의 부조 풍경",
        "en": "Paper-strip relief landscape",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "띠의 곡률과 층을 조합한 입체 부조",
        "goalEn": "Curved paper strips form a sculptural relief",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "clay",
    "ko": "점토 공작",
    "en": "Clay",
    "icon": "clay",
    "color": "#F0DDC6",
    "recipes": [
      {
        "id": "clay-006",
        "category": "clay",
        "ko": "물가의 거북이",
        "en": "Pond turtle sculpture",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "등껍질과 다리의 비례 및 입체 질감",
        "goalEn": "Proportioned shell and limbs with sculptural texture",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "clay-009",
        "category": "clay",
        "ko": "작은 이끼 정원",
        "en": "Miniature moss garden",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "다양한 식생 조형과 공간 구성이 어우러진 작품",
        "goalEn": "Plant forms composed into a miniature garden",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "clay-010",
        "category": "clay",
        "ko": "공룡 전시 조형",
        "en": "Dinosaur display sculpture",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "골격과 무게 중심을 고려한 독자적인 공룡 조형",
        "goalEn": "An original dinosaur form with balanced anatomy",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "blocks",
    "ko": "블록 조립",
    "en": "Building blocks",
    "icon": "blocks",
    "color": "#E1E7F4",
    "recipes": [
      {
        "id": "blocks-004",
        "category": "blocks",
        "ko": "아치형 보행교",
        "en": "Arched footbridge",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "하중을 지지하는 아치 구조와 반복 조립",
        "goalEn": "Repeatable assembly of a load-bearing arch",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "blocks-007",
        "category": "blocks",
        "ko": "관절형 탐사 로봇",
        "en": "Articulated explorer robot",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "관절 구조로 자세를 바꿀 수 있는 로봇",
        "goalEn": "Poseable robot with articulated joints",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "blocks-010",
        "category": "blocks",
        "ko": "개폐식 도개교",
        "en": "Opening drawbridge",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "실제로 움직이는 연결 구조와 교량 디자인",
        "goalEn": "A bridge with working opening linkage",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "wood",
    "ko": "나무 공작",
    "en": "Woodcraft",
    "icon": "wood",
    "color": "#E9DFC9",
    "recipes": [
      {
        "id": "wood-007",
        "category": "wood",
        "ko": "끼워 맞추는 작은 건축물",
        "en": "Slot-fit timber pavilion",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "접착 없이 조립 가능한 구조와 건축 조형",
        "goalEn": "Glue-free interlocking architectural form",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "wood-008",
        "category": "wood",
        "ko": "원목 소품 수납함",
        "en": "Wooden keepsake organizer",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "뚜껑·맞춤 결합과 생활 속 활용",
        "goalEn": "Joinery, lid and useful storage",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "wood-009",
        "category": "wood",
        "ko": "회전하는 목제 풍차",
        "en": "Rotating wooden windmill",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "회전축과 날개 비례를 갖춘 장식 모형",
        "goalEn": "Decorative model with working rotor",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "wood-010",
        "category": "wood",
        "ko": "미니 원목 가구 세트",
        "en": "Miniature timber furniture set",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "서로 어울리는 가구 비례와 결합 기법",
        "goalEn": "Coordinated furniture proportions and joints",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "beads",
    "ko": "비즈 공작",
    "en": "Beads",
    "icon": "beads",
    "color": "#E5DEF4",
    "recipes": [
      {
        "id": "beads-006",
        "category": "beads",
        "ko": "두 줄 비즈 팔찌",
        "en": "Double-strand beaded bracelet",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "색상과 반복 구조를 이용한 착용 가능한 장신구",
        "goalEn": "Wearable jewelry with repeat patterns",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "beads-007",
        "category": "beads",
        "ko": "입체 비즈 꽃 장식",
        "en": "Sculptural beaded blossom",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "꽃잎의 입체 곡률과 연결 구조",
        "goalEn": "Curved petals with three-dimensional connections",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "beads-010",
        "category": "beads",
        "ko": "기하학 비즈 조각",
        "en": "Geometric bead sculpture",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "대칭과 연결 장력을 활용한 입체 조형",
        "goalEn": "Symmetry and connection tension in sculpture",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "knots",
    "ko": "실과 매듭",
    "en": "Thread & knots",
    "icon": "thread",
    "color": "#DFE9E5",
    "recipes": [
      {
        "id": "knots-007",
        "category": "knots",
        "ko": "기하학 마크라메 벽 장식",
        "en": "Geometric macrame wall hanging",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "매듭 반복과 길이 변화로 만드는 실내 장식",
        "goalEn": "Repeating knots and lengths form wall decor",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "knots-009",
        "category": "knots",
        "ko": "매듭 미니 토트백",
        "en": "Knotted mini tote",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "하중 분산과 손잡이를 고려한 실용 가방",
        "goalEn": "A useful bag designed for load distribution",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "knots-010",
        "category": "knots",
        "ko": "직조 태피스트리",
        "en": "Woven tapestry",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "색상과 질감의 반복을 이용한 자체 직조 작품",
        "goalEn": "An original woven artwork with color and texture",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "knitting",
    "ko": "뜨개질",
    "en": "Knitting & crochet",
    "icon": "thread",
    "color": "#F0E0DC",
    "recipes": [
      {
        "id": "knitting-006",
        "category": "knitting",
        "ko": "뜨개 꽃 브로치",
        "en": "Crochet blossom brooch",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "꽃잎 입체 구조를 활용한 착용 장식",
        "goalEn": "Wearable shaped crochet blossom",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "knitting-008",
        "category": "knitting",
        "ko": "원형 수납 바구니",
        "en": "Crochet storage basket",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "코 늘리기·줄이기와 형태 유지",
        "goalEn": "Shaping and structural stability through stitches",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "knitting-010",
        "category": "knitting",
        "ko": "입체 동물 인형",
        "en": "Sculptural animal doll",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "표정·몸통·관절 비례를 고려한 자체 인형",
        "goalEn": "Original doll with balanced body and features",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "fabric",
    "ko": "천 공작",
    "en": "Fabric crafts",
    "icon": "fabric",
    "color": "#E6E0EF",
    "recipes": [
      {
        "id": "fabric-006",
        "category": "fabric",
        "ko": "기하 패턴 쿠션",
        "en": "Geometric patchwork cushion",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "봉제 구조와 패턴 배치의 조화",
        "goalEn": "Coordinated sewing structure and patterns",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "fabric-007",
        "category": "fabric",
        "ko": "여행용 패브릭 파우치",
        "en": "Travel fabric pouch",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "입체 바닥과 여밈을 갖춘 실용 소품",
        "goalEn": "Useful pouch with volume and closure",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "fabric-009",
        "category": "fabric",
        "ko": "입체 봉제 동물",
        "en": "Three-dimensional sewn animal",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "평면 재단을 입체 곡면으로 연결하는 조형",
        "goalEn": "Flat patterns join into a sculpted volume",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "fabric-010",
        "category": "fabric",
        "ko": "패브릭 토트백",
        "en": "Fabric tote bag",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "하중을 견디는 손잡이와 내부 구조",
        "goalEn": "Durable handles and interior structure",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "recycle",
    "ko": "재활용 공작",
    "en": "Recycled crafts",
    "icon": "cube",
    "color": "#DEE8D8",
    "recipes": [
      {
        "id": "recycle-006",
        "category": "recycle",
        "ko": "모듈형 책상 정리함",
        "en": "Modular desk organizer",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "재사용 재료로 조립 가능한 생활용품",
        "goalEn": "Useful modular storage from reclaimed material",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "recycle-008",
        "category": "recycle",
        "ko": "골판지 인형 극장",
        "en": "Cardboard puppet theater",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "무대와 교체형 배경을 갖춘 놀이 공간",
        "goalEn": "Playable stage with interchangeable scenery",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "recycle-010",
        "category": "recycle",
        "ko": "움직이는 골판지 무대",
        "en": "Moving cardboard stage",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "가동 장치가 결합된 독자적인 입체 무대",
        "goalEn": "Original stage with moving components",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "science",
    "ko": "과학 공작",
    "en": "Science crafts",
    "icon": "science",
    "color": "#E1E8F3",
    "recipes": [
      {
        "id": "science-001",
        "category": "science",
        "ko": "균형을 잡는 새 조각",
        "en": "Balancing bird sculpture",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "무게 중심과 균형을 활용한 움직이는 조형",
        "goalEn": "A kinetic sculpture using center of mass",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "science-005",
        "category": "science",
        "ko": "고무줄 구동 자동차",
        "en": "Rubber-band powered racer",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "에너지 전달과 실제 주행 성능을 고려한 차",
        "goalEn": "A functional racer designed around energy transfer",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "science-007",
        "category": "science",
        "ko": "회전하면 피어나는 꽃",
        "en": "Cam-driven blooming flower",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "회전 운동을 꽃잎의 움직임으로 변환",
        "goalEn": "A cam converts rotation to flower motion",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "science-010",
        "category": "science",
        "ko": "연동 오토마타",
        "en": "Linked automaton",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "여러 가동 부품의 움직임이 연결되는 기계 작품",
        "goalEn": "A mechanical artwork with coordinated movement",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "electronics",
    "ko": "전자 공작",
    "en": "Electronics",
    "icon": "science",
    "color": "#E0EAE4",
    "recipes": [
      {
        "id": "electronics-006",
        "category": "electronics",
        "ko": "불이 켜지는 미니 하우스",
        "en": "Illuminated miniature house",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "모형의 공간 설계와 저전압 조명 통합",
        "goalEn": "Miniature architecture with low-voltage lighting",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "electronics-008",
        "category": "electronics",
        "ko": "반응형 무드 조명",
        "en": "Responsive mood light",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "센서와 조명 외형의 조화",
        "goalEn": "A sensor-driven light with a crafted enclosure",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "electronics-009",
        "category": "electronics",
        "ko": "빛나는 미니 도시",
        "en": "Illuminated miniature city",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "건축물과 조명 배치를 연결한 풍경",
        "goalEn": "A composed cityscape with integrated lighting",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "miniature",
    "ko": "미니어처",
    "en": "Miniatures",
    "icon": "house",
    "color": "#EEE2D4",
    "recipes": [
      {
        "id": "miniature-006",
        "category": "miniature",
        "ko": "작은 서재 책장",
        "en": "Miniature library shelf",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "책의 축척·수납 구조와 디테일",
        "goalEn": "Scaled books and a detailed shelving structure",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "miniature-007",
        "category": "miniature",
        "ko": "빛이 드는 작은 방",
        "en": "Sunlit miniature room",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "가구와 벽면, 공간의 비례 구성",
        "goalEn": "Furniture, walls and spatial proportions",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "miniature-009",
        "category": "miniature",
        "ko": "골목의 작은 가게",
        "en": "Little street shop",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "외관·간판·창문이 어우러진 미니 건축물",
        "goalEn": "A miniature building with facade and shop details",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "miniature-010",
        "category": "miniature",
        "ko": "골목 디오라마",
        "en": "Street diorama",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "축척과 원근을 맞춘 완성도 높은 공간 조형",
        "goalEn": "A cohesive scene with consistent scale and perspective",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "nature",
    "ko": "자연물 공작",
    "en": "Nature crafts",
    "icon": "leaf",
    "color": "#DDE9D2",
    "recipes": [
      {
        "id": "nature-005",
        "category": "nature",
        "ko": "나뭇가지 식물 액자",
        "en": "Botanical twig frame",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "자연 재료를 활용한 조형적 액자",
        "goalEn": "A sculptural frame of natural materials",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "nature-006",
        "category": "nature",
        "ko": "압화 정원 카드",
        "en": "Pressed-flower garden card",
        "level": 2,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "식물의 자연 색과 구성을 활용한 작품",
        "goalEn": "An arrangement of natural color and plant form",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "nature-009",
        "category": "nature",
        "ko": "작은 자연 정원",
        "en": "Miniature natural garden",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "자연물의 형태에 맞춘 공간 구성",
        "goalEn": "A landscape composed around natural materials",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "balloon",
    "ko": "풍선 공작",
    "en": "Balloon crafts",
    "icon": "balloon",
    "color": "#F4DFE1",
    "recipes": [
      {
        "id": "balloon-006",
        "category": "balloon",
        "ko": "입체 나비 장식",
        "en": "Sculptural balloon butterfly",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "풍선 부피와 대칭을 활용한 입체 장식",
        "goalEn": "Three-dimensional decor shaped by balloon volume",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "balloon-009",
        "category": "balloon",
        "ko": "풍선 꽃다발",
        "en": "Balloon flower bouquet",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "여러 형태의 꽃을 조합한 선물용 작품",
        "goalEn": "Gift arrangement combining several flower forms",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "balloon-010",
        "category": "balloon",
        "ko": "공간 풍선 조형",
        "en": "Spatial balloon sculpture",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "여러 풍선의 장력·비례·결합을 이용한 조형",
        "goalEn": "Sculpture using tension, scale and connection",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  },
  {
    "id": "drawing",
    "ko": "그림 그리기",
    "en": "Drawing",
    "icon": "draw",
    "color": "#F1E8D1",
    "recipes": [
      {
        "id": "drawing-007",
        "category": "drawing",
        "ko": "숲속 동물 일러스트",
        "en": "Woodland animal illustration",
        "level": 3,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "자체 구도와 형태·명암을 갖춘 완성 그림",
        "goalEn": "A complete original composition with form and shading",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "drawing-009",
        "category": "drawing",
        "ko": "원근감 있는 골목 풍경",
        "en": "Perspective street illustration",
        "level": 4,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "소실점과 광원, 공간 깊이를 표현",
        "goalEn": "Perspective, light and spatial depth",
        "quality": "unreviewed",
        "artStatus": "draft"
      },
      {
        "id": "drawing-010",
        "category": "drawing",
        "ko": "자체 캐릭터가 있는 장면",
        "en": "Original character scene",
        "level": 5,
        "status": "research",
        "rights": "pending",
        "physical": "not-tested",
        "goalKo": "캐릭터와 배경의 구도 및 이야기 표현",
        "goalEn": "Original character, setting and visual storytelling",
        "quality": "unreviewed",
        "artStatus": "draft"
      }
    ]
  }
];
const recipes=categories.flatMap(c=>c.recipes);
const findRecipe=id=>recipes.find(r=>r.id===id);
const findCategory=id=>categories.find(c=>c.id===id);

return {categories,recipes};
})();
const {origamiResearch}=(()=>{
// Origami-first R&D queue. Names are design subjects, NOT approved designs or ready-to-fold recipes.
// Individual geometry, rights, physical feasibility, and visual match must be verified before publication.
const groups=[
  [
    "mammals",
    "야생 포유류",
    "Wild mammals",
    "몸통·머리·네 다리·꼬리의 균형",
    "기본 분기, 안쪽 뒤집기, 입체 성형",
    "사자,호랑이,표범,치타,재규어,퓨마,스라소니,늑대,붉은여우,북극여우,코요테,승냥이,불곰,북극곰,판다,말레이곰,하이에나,아프리카코끼리,아시아코끼리,기린,얼룩말,검은코뿔소,하마,물소,들소,누,임팔라,오릭스,쿠두,스프링복,무스,순록,붉은사슴,노루,산양,아이벡스,멧돼지,혹멧돼지,낙타,라마"
  ],
  [
    "small-mammals",
    "소형·수목 포유류",
    "Small and arboreal mammals",
    "실제 귀·발·꼬리 형태와 자세",
    "세부 분기, 바깥 뒤집기, 주름",
    "유럽토끼,산토끼,고슴도치,두더지,땃쥐,청설모,날다람쥐,다람쥐,프레리도그,마멋,비버,수달,밍크,담비,족제비,오소리,스컹크,라쿤,코아티,레서판다,미어캣,몽구스,천산갑,아르마딜로,개미핥기,나무늘보,코알라,캥거루,웜뱃,쿼카,주머니하늘다람쥐,오리너구리,가시두더지,여우원숭이,안경원숭이,긴팔원숭이,오랑우탄,고릴라,침팬지,박쥐"
  ],
  [
    "birds",
    "조류",
    "Birds",
    "부리·날개·꼬리·발의 비례와 자세",
    "새 기본형, 역접기, 깃 주름",
    "흰머리수리,검독수리,송골매,참매,황조롱이,물수리,콘도르,수리부엉이,흰올빼미,가면올빼미,두루미,황새,왜가리,백로,홍학,펠리컨,따오기,저어새,공작,꿩,칠면조,뿔닭,닭,메추라기,타조,에뮤,화식조,키위,백조,기러기,청둥오리,원앙,황제펭귄,바다오리,알바트로스,갈매기,물총새,딱따구리,큰부리새,벌새"
  ],
  [
    "bird-detail",
    "작은 새와 열대 조류",
    "Songbirds and tropical birds",
    "몸통의 입체감과 종별 깃털·볏",
    "비대칭 분기, 주름, 겹 성형",
    "제비,칼새,참새,박새,곤줄박이,직박구리,동박새,오목눈이,뱁새,꾀꼬리,찌르레기,까치,까마귀,어치,호반새,팔색조,후투티,파랑새,뻐꾸기,검은딱새,흰눈썹황금새,울새,멋쟁이새,홍방울새,십자매,카나리아,금화조,잉꼬,왕관앵무,회색앵무,유황앵무,금강앵무,무지개로리,극락조,코뿔새,벌잡이새,군함조,가마우지,쏙독새,도요새"
  ],
  [
    "marine",
    "해양 포유류·어류",
    "Marine vertebrates",
    "유선형 몸통·지느러미·꼬리의 비례",
    "물고기 기본형, 비대칭 플랩, 곡면",
    "흰긴수염고래,혹등고래,향유고래,범고래,벨루가,일각고래,큰돌고래,참돌고래,바다사자,물개,바다코끼리,듀공,매너티,백상아리,망치상어,고래상어,톱상어,가오리,만타가오리,전기가오리,참치,황새치,청새치,돛새치,연어,송어,잉어,금붕어,아로와나,엔젤피시,나비고기,흰동가리,복어,개복치,쏠배감펭,해마,장어,곰치,실러캔스,날치"
  ],
  [
    "marine-invert",
    "바다 무척추동물",
    "Marine invertebrates",
    "촉수·껍데기·방사형 구조",
    "방사 분기, 다중 역접기, 모듈",
    "문어,대왕오징어,갑오징어,꼴뚜기,앵무조개,보름달물해파리,사자갈기해파리,관해파리,말미잘,산호 가지,뇌산호,부채산호,불가사리,거미불가사리,성게,해삼,바다나리,전복,소라,고둥,가리비,굴,홍합,대합,키조개,삿갓조개,갯민숭달팽이,군소,바다토끼,꽃게,대게,킹크랩,소라게,도둑게,바닷가재,닭새우,보리새우,갯가재,따개비,투구게"
  ],
  [
    "reptiles",
    "파충류·양서류",
    "Reptiles and amphibians",
    "팔다리·턱·등갑·몸통의 입체 해부 구조",
    "세부 분기, 역접기, 비늘 주름",
    "나일악어,앨리게이터,가비알,코모도왕도마뱀,이구아나,카멜레온,도마뱀붙이,장지뱀,왕도마뱀,뿔도마뱀,아가마,목도리도마뱀,날도마뱀,유리도마뱀,코브라,방울뱀,비단뱀,아나콘다,산호뱀,살무사,왕뱀,바다거북,장수거북,붉은귀거북,자라,육지거북,늑대거북,악어거북,청개구리,황소개구리,독화살개구리,유리개구리,나무개구리,두꺼비,뿔개구리,도롱뇽,우파루파,영원,사이렌도롱뇽,무족영원"
  ],
  [
    "insects",
    "곤충",
    "Insects",
    "6개 다리와 더듬이·날개·몸통의 분기",
    "박스 플리팅, 다중 분기, 싱크",
    "장수풍뎅이,사슴벌레,헤라클레스장수풍뎅이,코끼리장수풍뎅이,하늘소,길앞잡이,비단벌레,무당벌레,반딧불이,물방개,소금쟁이,장구애비,물자라,노린재,사마귀,난초사마귀,대벌레,잎벌레,메뚜기,귀뚜라미,여치,땅강아지,매미,잠자리,실잠자리,하루살이,강도래,풀잠자리,개미귀신,왕개미,불개미,꿀벌,뒤영벌,장수말벌,호랑나비,제비나비,모르포나비,왕나비,누에나방,유리날개나방"
  ],
  [
    "arthropods",
    "절지동물·육상 무척추동물",
    "Arthropods and land invertebrates",
    "다리와 체절의 정확한 분리",
    "다중 분기, 가는 플랩, 반복 주름",
    "타란툴라,늑대거미,깡충거미,왕거미,무당거미,게거미,물거미,공작거미,검은과부거미,전갈,채찍전갈,낙타거미,의갈,장님거미,진드기,응애,왕지네,그리마,노래기,쥐며느리,공벌레,땅거머리,지렁이,편형동물,민달팽이,정원달팽이,아프리카왕달팽이,귀뚜라미붙이,집게벌레,좀벌레,톡토기,흰개미,바퀴,벼룩,등에,파리,모기,각다귀,깔따구,애벌레"
  ],
  [
    "prehistoric",
    "고생물",
    "Prehistoric creatures",
    "골격의 특징과 실제 자세",
    "비대칭 분기, 긴 꼬리·뿔·돛 구조",
    "티라노사우루스,트리케라톱스,스테고사우루스,브라키오사우루스,디플로도쿠스,아파토사우루스,벨로키랍토르,데이노니쿠스,스피노사우루스,알로사우루스,카르노타우루스,파키케팔로사우루스,안킬로사우루스,파라사우롤로푸스,이구아노돈,테리지노사우루스,오비랍토르,콤프소그나투스,미크로랍토르,아르카이옵테릭스,케찰코아틀루스,프테라노돈,람포린쿠스,디모르포돈,플레시오사우루스,엘라스모사우루스,이크티오사우루스,모사사우루스,플리오사우루스,디메트로돈,리스트로사우루스,에리옵스,매머드,검치호,메가테리움,글립토돈,도도,모아,삼엽충,암모나이트"
  ],
  [
    "fantasy",
    "신화와 상상 생물",
    "Mythical creatures",
    "상징적 실루엣·날개·뿔·복합 신체",
    "복합 기본형, 다중 분기, 곡면",
    "동양용,서양용,와이번,해룡,불사조,그리핀,히포그리프,페가수스,유니콘,키린,해태,백택,봉황,삼족오,구미호,미노타우로스,켄타우로스,만티코어,키메라,스핑크스,바실리스크,코카트리스,히드라,케르베로스,크라켄,레비아탄,요르문간드,네시,인어,셀키,물의 정령,바람의 정령,나무 정령,바위 골렘,달 토끼,천마,서리 늑대,별빛 사슴,산호 용,구름 고래"
  ],
  [
    "flowers",
    "꽃",
    "Flowers",
    "꽃받침·꽃잎 배열·입체 개화 구조",
    "방사 기본형, 꽃잎 접기, 곡면",
    "장미,튤립,백합,연꽃,수련,모란,작약,동백,매화,벚꽃,목련,수선화,아이리스,붓꽃,프리지어,히아신스,라넌큘러스,아네모네,양귀비,코스모스,해바라기,데이지,거베라,국화,달리아,백일홍,카네이션,금잔화,나팔꽃,도라지꽃,무궁화,히비스커스,수국,라벤더,등나무꽃,아카시아꽃,은방울꽃,호접란,극락조화,칼라"
  ],
  [
    "botanical",
    "식물·정원",
    "Botanical forms",
    "잎맥·분지·성장 구조의 조형",
    "주름, 가지 분기, 모듈 연결",
    "단풍잎,은행잎,참나무잎,버드나무잎,포플러잎,유칼립투스,몬스테라,고사리,공작고사리,야자수,코코넛나무,대나무,소나무,전나무,삼나무,자작나무,수양버들,바오밥나무,선인장 기둥,부채선인장,알로에,에케베리아,하월시아,용설란,산세베리아,틸란드시아,아이비,클로버,물옥잠,식충식물 파리지옥,네펜데스,솔방울,도토리,밤송이,연밥,보리 이삭,벼 이삭,밀 이삭,억새,산호수"
  ],
  [
    "food",
    "과일·채소·식물 조형",
    "Fruit and harvest sculptures",
    "실제 볼륨과 줄기·잎의 구조",
    "입체 상자형, 방사 주름, 곡면",
    "사과 열매,배 열매,복숭아,자두,살구,체리 한 쌍,딸기,산딸기,블랙베리,블루베리 송이,포도 송이,귤,오렌지,레몬,라임,유자,석류,감,무화과,키위 열매,망고,파인애플,바나나 송이,수박,참외,멜론,아보카도,용과,두리안,망고스틴,호박,단호박,가지,파프리카,고추,토마토,당근,옥수수,브로콜리,양배추"
  ],
  [
    "aircraft",
    "비행체",
    "Aircraft",
    "날개·꼬리날개·동체 및 실제 접기 구조",
    "중앙 접기, 날개 잠금, 다중 주름",
    "삼각 델타 글라이더,장거리 활공기,곡면 날개 글라이더,쌍꼬리 글라이더,후퇴익 글라이더,카나드 글라이더,저속 체공기,스턴트 비행기,원환 비행체,부메랑형 비행체,무동력 날개형,단엽 프로펠러기,복엽기,삼엽기,수상 비행기,비행정,여객기,화물 수송기,초음속 여객기,장거리 정찰기,전방 후퇴익 기체,삼각익 제트기,가변익 기체,전익기,쌍동체 기체,수직이착륙기,틸트로터,헬리콥터,쌍로터 헬리콥터,자동회전 헬리콥터,종이 낙하산형,비행선,열기구,기상 관측기,무인 탐사기,날갯짓 비행체,회전 날개 씨앗 모형,날개 접이식 기체,곡예 복엽기,원형 날개 기체"
  ],
  [
    "watercraft",
    "선박·해양 구조물",
    "Watercraft",
    "선체·돛·갑판의 실제 입체 구조",
    "보트 기본형, 포켓 잠금, 비대칭 접기",
    "단일 돛단배,쌍돛 요트,삼각돛 라틴선,쌍동선,삼동선,카누,카약,곤돌라,베네치아 수상택시,용선,뗏목,바이킹 장선,범선,클리퍼 범선,정크선,카라벨,갤리온,갤리선,증기 외륜선,유람선,여객 페리,고속선,예인선,어선,트롤선,연안 낚싯배,화물선,컨테이너선,탱커,쇄빙선,연구선,구조정,구명정,순찰선,잠수정,잠수함,수중 탐사 로봇,해상 플랫폼,부유 등대,접이식 보트"
  ],
  [
    "vehicles",
    "육상 이동체",
    "Land vehicles",
    "차체·바퀴의 입체 형태·기계 비례",
    "박스 플리팅, 포켓, 모듈",
    "클래식 세단,쿠페,해치백,스테이션왜건,컨버터블,스포츠카,로드스터,오프로드 자동차,캠핑카,밴,픽업트럭,택시,이층버스,저상버스,스쿨버스,트램,증기기관차,디젤기관차,전기기관차,고속철도,모노레일,산악철도,화물 열차 객차,전차,자전거,산악자전거,오토바이,사이드카,스쿠터,세발자전거,인력거,마차,썰매,스노모빌,트랙터,굴착기,불도저,크레인 차량,덤프트럭,청소차"
  ],
  [
    "space",
    "우주 탐사",
    "Space exploration",
    "모듈·안테나·패널·입체 대칭",
    "모듈 연결, 박스 접기, 방사 구조",
    "다단 발사체,재사용 발사체,우주왕복선,유인 캡슐,달 착륙선,달 탐사차,화성 탐사차,소행성 탐사선,혜성 탐사선,목성 탐사선,토성 탐사선,태양 탐사선,심우주 탐사선,큐브 위성,통신 위성,기상 위성,항법 위성,광학 관측 위성,전파 관측 위성,우주 망원경,접이식 거울 망원경,태양돛 탐사선,전기 추진 탐사선,궤도 정거장,회전형 우주 거주지,달 기지,화성 기지,우주 온실,궤도 정비 로봇,도킹 모듈,우주 화물선,외부 작업 로봇팔,우주 안테나 배열,행성 고리 모형,달 표면 분화구 조형,토성 조형,지구 구형 조형,화성 지형 조형,소행성 다면체,우주 비행사"
  ],
  [
    "architecture",
    "건축·공간 조형",
    "Architecture",
    "자립·공간·지붕·하중 경로",
    "직각 접기, 모듈 잠금, 주름",
    "박공지붕 오두막,경사지붕 별장,한옥 기와집,초가집,일본식 목조가옥,스위스 산장,지중해 안뜰집,수상 가옥,고상 가옥,통나무집,풍차 건축물,물레방앗간,해안 등대,종탑,시계탑,전망대,성문,성곽 탑,석조 아치교,현수교,사장교,도개교,목조 지붕교,기둥 회랑,돔 파빌리온,다각형 정자,원형 극장,계단식 극장,피라미드 건축,지구라트,계단식 정원,유리 온실,아치형 온실,기하학 대성당,고딕 첨탑,쌍탑 건축,나선형 타워,테라스 빌딩,텐트 파빌리온,접이식 쉘터"
  ],
  [
    "containers",
    "수납·실용 용기",
    "Functional containers",
    "뚜껑·내부 공간·잠금·사용성",
    "상자 기본형, 탭 잠금, 모듈",
    "사각 뚜껑 상자,직사각 보석 상자,삼각 선물 상자,오각 선물 상자,육각 선물 상자,팔각 선물 상자,별형 선물 상자,하트형 선물 상자,마름모 용기,타원형 종이 바구니,원형 주름 용기,뚜껑 일체형 상자,미닫이 상자,서랍형 상자,이중 수납 상자,칸막이 정리함,네 칸 약통,팔각 꽃잎 그릇,연꽃 그릇,접이식 과자 그릇,긴 연필 트레이,명함 케이스,카드 지갑,동전 지갑,봉투형 편지함,잠금 편지 봉투,서류 포켓,여권 커버,책 커버,모서리 책갈피 세트,안경 케이스,작은 도구 케이스,종이 펜꽂이,책상 휴대폰 받침,접이식 사진 스탠드,접이식 액자,벽걸이 포켓,접이식 바구니,손잡이 선물 가방,접이식 도시락 모형"
  ],
  [
    "decor",
    "장식·패션 조형",
    "Decor and wearable forms",
    "착용·전시·공간 장식의 완성도",
    "포켓 잠금, 방사 주름, 모듈",
    "나비넥타이,보타이 브로치,꽃잎 브로치,기하학 목걸이 펜던트,다면체 펜던트,종이 귀걸이,접이식 반지,팔찌 모듈,티아라,왕관,베레모,삼각 챙 모자,넓은 챙 모자,종이 부채 장식,방사형 부채,깃털 부채,종이 우산 모형,손잡이 파라솔,장식 랜턴,육각 랜턴,다면체 전등갓,원통 주름 전등갓,층형 전등갓,구형 모빌,별 모빌,새 모빌,물고기 모빌,나뭇잎 모빌,꽃 모빌,종이 화환,잎 화환,별 화환,입체 리본,선물용 겹 리본,냅킨 꽃 접기,냅킨 왕관 접기,테이블 자리표 스탠드,테이블 꽃병,벽걸이 기하 조형,접이식 장식 병풍"
  ],
  [
    "kinetic",
    "가동·놀이 종이 구조",
    "Kinetic paper structures",
    "실제 가동 범위·반복 작동·잠금",
    "연동 힌지, 주름, 회전 잠금",
    "날갯짓 새,부리 움직이는 새,뛰어오르는 개구리,뛰는 토끼,딸깍 접이식 장난감,입 여는 악어,고개 움직이는 말,꼬리 흔드는 물고기,날개 퍼덕이는 나비,접이식 꽃봉오리,연꽃 개폐 구조,접이식 연꽃등,회전 종이 팽이,회전 링,나선 회전 장식,바람개비 접기,종이 프로펠러,회전 원통 구조,접이식 망원경 구조,신축 아코디언,종이 벨로즈,팝업 스프링,신축 육각 튜브,신축 사각 튜브,접이식 다리,가동 집게 구조,가동 로봇 팔,가동 손가락,접이식 발톱,가동 다각 링,뒤집히는 큐브,연속 전환 육면체,면 전환 삼각 링,접이식 공,축소형 구체,펼쳐지는 원판,펼쳐지는 정원 조형,접이식 미니 의자,접이식 미니 테이블,변형 다면체"
  ],
  [
    "polyhedra",
    "다면체·수학 조형",
    "Polyhedra",
    "다면체의 실제 모서리 연결과 닫힘",
    "모듈 접기, 포켓 연결, 각도 검증",
    "정사면체 모듈 조형,정육면체 모듈 조형,정팔면체 모듈 조형,정십이면체 모듈 조형,정이십면체 모듈 조형,절두 사면체,절두 육면체,절두 팔면체,절두 십이면체,절두 이십면체,육팔면체,십이이십면체,마름모 육면체,마름모 십이면체,마름모 삼십면체,삼각 쌍뿔,오각 쌍뿔,육각 쌍뿔,팔각 쌍뿔,삼각 반각기둥,사각 반각기둥,오각 반각기둥,육각 반각기둥,팔각 반각기둥,별 사면체,작은 별 십이면체,큰 별 십이면체,큰 십이면체,큰 이십면체,삼각 지오데식 돔,오각 지오데식 돔,육각 지오데식 돔,다면체 격자 구,기하학 토러스,팔면체 사슬,사면체 나선,다면체 꽃 구,결정형 모듈 조형,다면체 속 다면체,개방형 다면체 프레임"
  ],
  [
    "tessellation",
    "주름·테셀레이션",
    "Pleats and tessellations",
    "반복 단위의 호환성과 실제 종이 변형",
    "격자 주름, 트위스트, 싱크, 비평탄 성형",
    "사각 트위스트 패널,삼각 트위스트 패널,육각 트위스트 패널,팔각 트위스트 연구,마름모 격자 패널,삼각 격자 파동,사각 격자 파동,육각 격자 파동,마름모 격자 파동,마름모 계단 주름,직선 아코디언 벽 조형,교차 아코디언 벽 조형,지그재그 물결 패널,사선 능선 패널,교차 능선 패널,다층 격자 부조,별 격자 부조,꽃잎 격자 부조,잎맥 격자 부조,산맥 격자 부조,벌집 격자 패널,다이아몬드 주름관,육각 주름관,삼각 주름관,사각 주름관,나선 주름관,원형 방사 주름판,타원 방사 주름판,방사 주름 돔,방사 주름 분화구,비대칭 부채 주름,곡선 주름 물결,곡선 주름 안장,곡선 주름 꽃잎,곡선 주름 껍질,곡선 주름 원뿔,곡선 주름 나선,이중 곡률 패널,가변 두께 주름 패널,팽창형 격자 조형"
  ],
  [
    "human",
    "인물·생활 장면",
    "Figures and human scenes",
    "몸통·팔다리·자세·의상의 조형",
    "다중 분기, 비대칭 접기, 겹 성형",
    "앉아 읽는 사람,서서 읽는 사람,걷는 사람,달리는 사람,점프하는 사람,발레 아라베스크,발레 피루엣,현대무용 자세,체조 물구나무,체조 균형 자세,요가 나무 자세,요가 전사 자세,등산객,스키 선수,스케이트 선수,서핑 선수,수영 선수,조정 선수,사이클 선수,축구 선수,농구 선수,야구 투수,야구 타자,테니스 선수,양궁 선수,펜싱 선수,골프 선수,피아노 연주자,바이올린 연주자,첼로 연주자,기타 연주자,플루트 연주자,지휘자,도예가,화가,정원사,목수,재봉사,요리사,천체 관측가"
  ]
];
const origamiFamilies=groups.map(([id,ko,en,form,techniques,names])=>({id,ko,en,form,techniques,count:names.split(",").length}));
const origamiResearch=groups.flatMap(([family,ko,en,form,techniques,names])=>names.split(",").map((subject,i)=>({id:"ori-"+family+"-"+String(i+1).padStart(3,"0"),family,subject,ko:subject,category:"origami",status:"research",geometry:"pending",art:"pending",rights:"pending",physical:"pending",level:null,formGoal:form,techniqueHypotheses:techniques})));

return {origamiResearch};
})();
const {foldCategories,foldResearch,groupOf}=(()=>{
// User-facing categories ordered by familiarity and play value, separate from technique/research families.
const foldCategories=[
["boats","배","Boats","boat",["watercraft"],"종이배,쌍둥이배,보물선,요술배,돛단배,노 젓는 보트,종이 범선"],
["planes","비행기","Airplanes","paper",["aircraft"],"기본 종이비행기,제비 비행기,배꼽 비행기,오징어 비행기,종이 부메랑 비행기,곡예 비행기"],
["tops","팽이","Spinning tops","top",[],"한 장 종이 팽이,두 장 결합 팽이,세 장 조립 팽이,별날개 팽이,육각 팽이,바람 팽이,회전 원반,손잡이 팽이"],
["minicars","미니카","Mini cars","car",["vehicles"],"한 장 미니카,기본 경주 미니카,넓은 차체 미니카,쐐기형 미니카,날개형 미니카,합체 미니카,접이식 미니카,슬라이딩 미니카"],
["toys","장난감","Toys","toy",["kinetic"],"딱지,동서남북,종이 풍선,종이 부메랑,손가락 인형,입이 움직이는 인형,종이 카메라,종이 공,변신 링,움직이는 종이 로봇"],
["flowers","꽃","Flowers","flower",["flowers"],"꽃줄기와 잎,한 송이 꽃다발,꽃 바구니,입체 꽃 화환"],
["animals","동물","Animals","animal",["mammals","small-mammals","reptiles"],"풍선 토끼,폴짝 개구리,입체 강아지,입체 고양이"],
["birds","새","Birds","bird",["birds","bird-detail"],"종이학,날갯짓 학,날개 펼친 학,입체 비둘기"],
["dinosaurs","공룡·상상 동물","Dinosaurs & fantasy","dino",["prehistoric","fantasy"],"알에서 나온 공룡,날개 펼친 용"],
["sea","바다 동물","Sea animals","fish",["marine","marine-invert"],"풍선 금붕어,입체 열대어"],
["bugs","곤충","Insects","butterfly",["insects","arthropods"],"날갯짓 나비"],
["space","로켓·우주","Rockets & space","rocket",["space"],"종이 로켓,우주 왕복선 모형"],
["gifts","상자·선물","Boxes & gifts","cube",["containers"],"꽃잎 선물 상자,학 장식 상자,종이 선물 봉투"],
["plants","나무·과일","Plants & fruit","leaf",["botanical","food"],"입체 크리스마스트리,과일 바구니"],
["decor","장식·패션","Decor & fashion","star",["decor"],"입체 별 장식,종이 팔찌 장식"],
["buildings","집·가구","Houses & furniture","house",["architecture"],"종이 의자,종이 테이블,접이식 피아노"],
["geometry","입체·기하학","Geometric forms","cube",["polyhedra","tessellation"],""],
["figures","인물","Figures","figure",["human"],""]
].map(([id,ko,en,icon,families,starter])=>({id,ko,en,icon,families,starter:starter?starter.split(","):[]}));
const familyToCategory=new Map(foldCategories.flatMap(c=>c.families.map(f=>[f,c.id])));
function classify(r){if(r.family==="kinetic"&&/팽이|회전 링|회전 원통|나선 회전/.test(r.subject))return "tops";return familyToCategory.get(r.family)||"geometry"}
const originalNames=new Set(origamiResearch.map(r=>r.subject));
const starters=foldCategories.flatMap(c=>c.starter.filter(s=>!originalNames.has(s)).map((subject,i)=>({id:"ori-priority-"+c.id+"-"+String(i+1).padStart(3,"0"),subject,ko:subject,category:"origami",group:c.id,status:"research",geometry:"pending",art:"pending",rights:"pending",physical:"pending",priority:1})));
const foldResearch=[...starters,...origamiResearch.map(r=>({...r,group:classify(r),priority:foldCategories.find(c=>c.id===classify(r)).starter.includes(r.subject)?1:2}))];
const recipeGroups={"plane":"planes","wave-screen":"geometry","origami-005":"boats","origami-007":"gifts","origami-009":"birds","origami-010":"flowers"};
const groupOf=r=>r.group||recipeGroups[r.id]||"geometry";

return {foldCategories,foldResearch,groupOf};
})();
const basic=(()=>{
// Shared polygon folding engine. Coordinates: x right, y down, z toward viewer.
// Each vertex carries its original sheet UV. All folds are rigid hinge rotations.
const E=1e-8,P=Math.PI, norm=a=>Math.hypot(...a), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),sub=(a,b)=>a.map((v,i)=>v-b[i]),lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const diamond=[[0,-1],[1,0],[0,1],[-1,0]],square=[[-1,-1],[1,-1],[1,1],[-1,1]];
const F=(a,b,side,ko,en,extra={})=>({a,b,side,ko,en,...extra});
const B=(p,q,ko,en,extra={})=>{let m=lerp(p,q,.5),d=[q[1]-p[1],p[0]-q[0]],b=[m[0]+d[0],m[1]+d[1]],s=Math.sign(d[0]*(p[1]-m[1])-d[1]*(p[0]-m[0]));return F(m,b,s,ko,en,extra)};
const rect=(x,y)=>[[-x,-y],[x,-y],[x,y],[-x,y]];
const designs=[
{id:"sailboat-basic",group:"boats",ko:"한 장 돛단배",en:"One-sheet sailboat",level:1,paper:diamond,size:"15×15cm",colors:["#628da5","#e7d7b6"],goalKo:"색종이 한 장으로 돛과 선체의 윤곽을 만드는 납작한 돛단배. 물에 띄우는 배는 아니에요.",goalEn:"A flat sailboat with a sail and hull silhouette; not a floating boat.",ops:[F([-1,0],[1,0],1,"아래 꼭짓점을 위로 접기","Fold the bottom point up"),F([-1,0],[1,0],-1,"다시 펼치기","Unfold",{undo:true}),F([-1,.36],[1,.36],1,"아래 꼭짓점을 뒤로 접기","Fold the bottom point behind",{under:true}),F([-1,0],[1,0],1,"선체를 살짝 앞으로 세우기","Angle the hull forward",{angle:32*P/180})]},
{id:"tulip-basic",group:"flowers",ko:"튤립 꽃송이",en:"Tulip blossom",level:1,paper:diamond,size:"15×15cm",colors:["#db8b9d","#c06a81"],goalKo:"종이 한 장으로 세 꽃잎이 드러나는 튤립 꽃송이를 접어요.",goalEn:"A one-sheet tulip blossom with three petals.",ops:[F([-1,0],[1,0],1,"아래 꼭짓점을 위로 접기","Fold the bottom point up"),B([-1,0],[-.48,-.86],"왼쪽 꽃잎 접기","Fold the left petal up"),B([1,0],[.48,-.86],"오른쪽 꽃잎 접기","Fold the right petal up")]},
{id:"paper-hat",group:"decor",ko:"종이 모자",en:"Paper hat",level:1,paper:rect(1,1.4),size:"20×28cm",colors:["#759eaf","#e8d9b9"],goalKo:"직사각형 종이로 삼각 모자와 양쪽 챙을 접어요. 착용할 때에는 머리 크기에 맞는 큰 종이가 필요해요.",goalEn:"Fold a triangular hat with two brim flaps; use larger paper to wear it.",ops:[F([-1,0],[1,0],-1,"윗면을 아래로 반 접기","Fold the top half down"),F([0,0],[0,1],1,"가운데를 반 접기","Make the center crease"),F([0,0],[0,1],-1,"다시 펼치기","Unfold",{undo:true}),B([-1,0],[0,1],"왼쪽 모서리를 가운데로","Fold the left corner to center"),B([1,0],[0,1],"오른쪽 모서리를 가운데로","Fold the right corner to center"),F([-1,1],[1,1],1,"앞쪽 챙을 위로 접기","Fold the front brim up",{select:"original-top"}),F([-1,1],[1,1],1,"뒤쪽 챙을 뒤로 접기","Fold the back brim up",{select:"original-bottom",under:true})]},
{id:"envelope-pocket",group:"gifts",ko:"종이 편지 봉투",en:"Paper letter envelope",level:1,paper:diamond,size:"20×20cm",colors:["#86aa9a","#f1e4c7"],goalKo:"한 장으로 작은 편지를 담는 봉투 모양. 접착이나 잠금 없이 접는 형태이며 보관 강도는 미검증이에요.",goalEn:"A one-sheet envelope shape for a note; no glue or locking closure.",ops:[B([-1,0],[.12,0],"왼쪽 끝 접기","Fold the left corner"),B([1,0],[-.12,0],"오른쪽 끝 접기","Fold the right corner"),B([0,1],[0,-.22],"아래쪽을 올려 접기","Fold the bottom flap up"),B([0,-1],[0,.36],"윗면을 내려 덮기","Fold the top flap down")]},
{id:"mini-car-flat",group:"minicars",ko:"종이 미니카 모형",en:"Folded mini car model",level:2,paper:square,size:"15×15cm",colors:["#bf766d","#e9d3ad"],goalKo:"종이 모서리를 접어 지붕과 두 바퀴의 윤곽을 만드는 납작한 자동차. 바퀴가 실제로 굴러가는 모형은 아니에요.",goalEn:"A flat car with a roof and two folded wheel shapes; it does not roll.",ops:[F([-1,.35],[1,.35],1,"아래 띠를 위로 접기","Fold the lower strip up"),B([-1,-.3],[-.64,.76],"왼쪽 바퀴 부분을 아래로 접기","Fold the left wheel flap down",{select:"bottom-strip"}),B([1,-.3],[.64,.76],"오른쪽 바퀴 부분을 아래로 접기","Fold the right wheel flap down",{select:"bottom-strip"}),B([-1,-1],[-.45,-.35],"앞쪽 지붕 모서리 접기","Shape the front roof",{under:true}),B([1,-1],[.45,-.35],"뒤쪽 지붕 모서리 접기","Shape the rear roof",{under:true}),F([-1,.64],[1,.64],1,"바퀴의 뾰족한 끝을 뒤로 접기","Blunt the wheel tips",{under:true})]},
{id:"delta-wing",group:"planes",ko:"삼각 날개 비행체",en:"Delta-wing paper model",level:2,paper:rect(.72,1),size:"A4",colors:["#668db7","#e7cc96"],goalKo:"삼각 날개와 가운데 접힘이 있는 종이 비행체 모형. 실제 비행 성능은 검증 전이에요.",goalEn:"A delta-wing paper model with a central ridge; flight untested.",ops:[F([0,-1],[0,1],-1,"가운데를 반 접기","Fold in half"),F([0,-1],[0,1],1,"가운데를 펼치기","Unfold",{undo:true}),B([-.72,-1],[0,-.28],"왼쪽 위 모서리 접기","Fold the upper left corner"),B([.72,-1],[0,-.28],"오른쪽 위 모서리 접기","Fold the upper right corner"),F([0,-1],[0,1],-1,"가운데를 살짝 접어 날개 각도 만들기","Angle the wings",{angle:40*P/180})]}
];
for(let i=designs.length-1;i>=0;i--)if(!["sailboat-basic","tulip-basic","paper-hat","envelope-pocket","mini-car-flat","delta-wing"].includes(designs[i].id))designs.splice(i,1);
for(const d of designs)d.view={az:0,el:d.id==="delta-wing"?1.07:1.35};
const clone=v=>({p:[...v.p],uv:[...v.uv]});
const area=(vs,key="p")=>Math.abs(vs.reduce((s,v,i)=>{let a=v[key],b=vs[(i+1)%vs.length][key];return s+a[0]*b[1]-a[1]*b[0]},0))/2;
function dist(p,o){let d=sub(o.b,o.a),v=sub(p,o.a);return o.side*(d[0]*v[1]-d[1]*v[0])/norm(d)}
function clip(vs,o,sign){let out=[];for(let i=0;i<vs.length;i++){let a=vs[i],b=vs[(i+1)%vs.length],x=dist(a.p,o)*sign,y=dist(b.p,o)*sign;if(x>=-E)out.push(clone(a));if(x*y< -E*E){let t=x/(x-y);out.push({p:lerp(a.p,b.p,t),uv:lerp(a.uv,b.uv,t)})}}return out.filter((v,i)=>i===0||norm(sub(v.p,out[i-1].p))>E)}
function rotate(p,o,u){let d=sub(o.b,o.a),t=d.map(x=>x/norm(d)),v=sub(p,o.a),k=dot(v,t),q=v.map((x,i)=>x-k*t[i]),a=(o.angle??P)*u;return [o.a[0]+k*t[0]+q[0]*Math.cos(a),o.a[1]+k*t[1]+q[1]*Math.cos(a),(o.under?-1:1)*norm(q)*Math.sin(a)]}
function prepare(faces,o){let moving=[],stay=[];for(let f of faces){let avg=f.v.reduce((s,v)=>s+v.uv[1],0)/f.v.length;let yes=!o.select||o.select==="original-top"&&avg<0||o.select==="original-bottom"&&avg>0||o.select==="bottom-strip"&&avg>.35;if(!yes){stay.push(f);continue}let a=clip(f.v,o,1),b=clip(f.v,o,-1);if(area(a)>E)moving.push({...f,v:a});if(area(b)>E)stay.push({...f,v:b})}return{moving,stay}}
function finish(p,o){let m=p.moving.map(f=>({...f,v:f.v.map(v=>({...v,p:rotate(v.p,o,1).slice(0,2)}))})).reverse();return o.under?[...m,...p.stay]:[...p.stay,...m]}
function compile(d){let faces=[{v:d.paper.map(p=>({p:[...p],uv:[...p]}))}],out=[];for(let i=0;i<d.ops.length;i++){let o=d.ops[i];if(o.undo){let prev=out[i-1];faces=[...prev.prep.stay,...prev.prep.moving];out.push({o:prev.o,prep:prev.prep,reverse:true,after:faces});continue}let prep=prepare(faces,o);if(!prep.moving.length)throw Error(d.id+" empty fold "+i);if(o.angle&&i!==d.ops.length-1)throw Error("Nonflat fold must be final");faces=o.angle?[...prep.stay,...prep.moving]:finish(prep,o);out.push({o,prep,after:faces})}return out}
function model(d,step,u){let r=compile(d)[step],t=r.reverse?1-u:u,p=r.prep,o=r.o;return [...p.stay.map((f,i)=>({layer:i,v:f.v.map(v=>({...v,xyz:[...v.p,0]}))})),...p.moving.map((f,i)=>({layer:o.under?-1-i:p.stay.length+p.moving.length-i,v:f.v.map(v=>({...v,xyz:rotate(v.p,o,t)}))}))]}
const xy=v=>v.map(x=>+x.toFixed(3)).join(",");
function scene(d,step,u,{az=d.view.az,el=d.view.el}={}){let fs=model(d,step,u),r=[Math.cos(az),-Math.sin(az),0],up=[Math.sin(az)*Math.sin(el),Math.cos(az)*Math.sin(el),-Math.cos(el)],eye=[Math.sin(az)*Math.cos(el),Math.cos(az)*Math.cos(el),Math.sin(el)],raw=fs.flatMap(f=>f.v.map(v=>[dot(v.xyz,r),dot(v.xyz,up)])),lo=[0,1].map(i=>Math.min(...raw.map(v=>v[i]))),hi=[0,1].map(i=>Math.max(...raw.map(v=>v[i]))),scale=Math.min(360/(Math.max(...d.paper.map(p=>p[0]))-Math.min(...d.paper.map(p=>p[0]))),224/(Math.max(...d.paper.map(p=>p[1]))-Math.min(...d.paper.map(p=>p[1])))),pr=v=>[240+(dot(v,r)-(lo[0]+hi[0])/2)*scale,155+(dot(v,up)-(lo[1]+hi[1])/2)*scale];let body="";
for(let f of [...fs].sort((a,b)=>{let depth=q=>q.v.reduce((s,v)=>s+dot(v.xyz,eye),0)/q.v.length;let flat=q=>q.v.every(v=>Math.abs(v.xyz[2])<1e-8);if(flat(a)&&flat(b))return a.layer-b.layer;let dz=depth(a)-depth(b);return Math.abs(dz)>1e-7?dz:a.layer-b.layer})){let a=f.v[0].xyz,b=f.v[1].xyz,c=f.v[2].xyz,U=sub(b,a),V=sub(c,a),n=f.v.reduce((N,v,i)=>{let a=v.xyz,b=f.v[(i+1)%f.v.length].xyz;return [N[0]+a[1]*b[2]-a[2]*b[1],N[1]+a[2]*b[0]-a[0]*b[2],N[2]+a[0]*b[1]-a[1]*b[0]]},[0,0,0]),l=norm(n)||1,front=dot(n,eye)>0,col=front?d.colors[0]:"#F5E6CD",shade=.05+.18*(1-Math.abs(n[2]/l)),points=f.v.map(v=>pr(v.xyz)).map(xy).join(" ");body+='<polygon points="'+points+'" fill="'+col+'" stroke="#30464a" stroke-width=".9" stroke-opacity=".42" stroke-linejoin="round"/><polygon points="'+points+'" fill="#18353c" opacity="'+shade+'"/>'}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 310"><title>'+d.en+'</title><defs><radialGradient id="bg"><stop stop-color="#fbfaf5"/><stop offset="1" stop-color="#dce5df"/></radialGradient></defs><rect width="480" height="310" fill="url(#bg)"/>'+body+'</svg>'}
const getDesign=id=>designs.find(d=>d.id===id);
function paperSVG(d,front){let w=d.paper===diamond?1:Math.max(...d.paper.map(p=>p[0]))-Math.min(...d.paper.map(p=>p[0])),h=d.paper===diamond?1:Math.max(...d.paper.map(p=>p[1]))-Math.min(...d.paper.map(p=>p[1]));return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" fill="'+(front?d.colors[0]:"#F5E6CD")+'"/></svg>'}

return {designs,scene,paperSVG};
})();
const wave=(()=>{
// One rectangular sheet. Parallel rigid folds, exact shared edge vertices.
// Original geometric study: standing paper screen, no cuts or glue.
const design={id:"wave-screen",ko:"파동 — 접이식 종이 조형",en:"Wave — folded paper sculpture",width:240,height:120,panels:8,steps:8,foldAngle:Math.PI,openAngle:Math.PI*70/180};
const stepNames=["첫 주름","두 번째 주름","세 번째 주름","네 번째 주름","다섯 번째 주름","여섯 번째 주름","일곱 번째 주름","주름을 펼쳐 자립시키기"];
const TAU=Math.PI*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
function angles(step,u){return Array.from({length:7},(_,i)=>{const order=6-i,sign=i%2?-1:1;let a=step===7?mix(design.foldAngle,design.openAngle,u):order<step?design.foldAngle:order===step?design.foldAngle*u:0;return sign*a})}
function mesh(step,u){let bends=angles(step,u),theta=0,x=0,z=0,out=[];for(let i=0;i<8;i++){let nx=x+30*Math.cos(theta),nz=z+30*Math.sin(theta);out.push({i,v:[[x,0,z],[nx,0,nz],[nx,120,nz],[x,120,z]],theta,creaseLeft:i>0&&((6-(i-1))<step||((6-(i-1))===step&&u>.85)||step===7)});x=nx;z=nz;theta+=bends[i]||0}return out}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const xy=v=>v.map(n=>Number(n.toFixed(3))).join(",");
function scene(step,u,{az=.58,el=.42,background=true}={}){const faces=mesh(step,u),r=[Math.cos(az),0,-Math.sin(az)],e=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],up=[-Math.sin(az)*Math.sin(el),Math.cos(el),-Math.cos(az)*Math.sin(el)];
const raw=faces.flatMap(f=>f.v).map(p=>[dot(p,r),-dot(p,up)]),min=[0,1].map(j=>Math.min(...raw.map(v=>v[j]))),max=[0,1].map(j=>Math.max(...raw.map(v=>v[j])));
// Fixed scene scale across animation; recenter horizontally using the full model bounds.
let scale=Math.min(340/240,202/120),cx=(min[0]+max[0])/2,cy=(min[1]+max[1])/2;
const p=v=>[240+(dot(v,r)-cx)*scale,155+(-dot(v,up)-cy)*scale];let body="";
for(const f of [...faces].sort((a,b)=>a.v.reduce((s,v)=>s+dot(v,e),0)-b.v.reduce((s,v)=>s+dot(v,e),0)||a.i-b.i)){let n=[-Math.sin(f.theta),0,Math.cos(f.theta)],front=dot(n,e)>=0,light=.73+.27*Math.abs(dot(n,[.45,.15,.88])),q=f.v.map(p),color=front?"#659985":"#F5E6CD";let points=q.map(xy).join(" ");body+='<polygon points="'+points+'" fill="'+color+'" stroke="#283d3e" stroke-opacity=".38" stroke-width=".85"/>';
body+='<polygon points="'+points+'" fill="#142b34" opacity="'+((1-light)*.65).toFixed(3)+'"/>';
if(f.creaseLeft)body+='<path d="M'+xy(q[0])+'L'+xy(q[3])+'" stroke="#203e3e" stroke-opacity=".55" stroke-width="1.1"/>';
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 310"><title>Wave paper sculpture, shared folded geometry</title>'+(background?'<rect width="480" height="310" fill="#e9ede6"/><ellipse cx="240" cy="254" rx="110" ry="9" fill="#263e37" opacity=".08"/>':'')+body+'</svg>'}
function printSVG(front=true){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" width="240mm" height="120mm"><rect width="240" height="120" fill="'+(front?"#659985":"#F5E6CD")+'"/></svg>'}

return {design,stepNames,scene,printSVG};
})();
const pocketEngine=(()=>{

// Exact symmetric six-crease waterbomb vertex: shared ray positions preserve rigid sectors.
// The square is centered at the origin in the XZ material plane.
const rays=[[-1,-1],[-1,0],[-1,1],[1,1],[1,0],[1,-1]];
function pocketRay(i,phase,size=1){
 const [x,z]=rays[i],b=phase*Math.PI/2,s=Math.sin(b),c=Math.cos(b);
 return z?[size*x,size*s,size*z*c]:[size*x*(1-s*s)/(1+s*s),size*2*s/(1+s*s),0]
}
function validatePocketMechanism(m){
 if(m?.kind!=="waterbomb"||!Number.isInteger(m.panel)||m.panel<0||m.panel>5||!Number.isFinite(m.size)||m.size<=0||![m.from,m.to].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||m.from===m.to)throw Error("invalid pocket mechanism");
 return m
}
function pocketPoint(uv,m,t){
 const i=m.panel,j=(i+1)%6,[a,b]=rays[i],[c,d]=rays[j],x=uv[0]/m.size,z=uv[2]/m.size,det=a*d-b*c;
 const u=(d*x-c*z)/det,v=(a*z-b*x)/det;
 if(Math.abs(uv[1])>1e-8||u< -1e-8||v< -1e-8||u+v>1+1e-8)throw Error("point outside pocket sector");
 const p=m.from+(m.to-m.from)*t,A=pocketRay(i,p,m.size),B=pocketRay(j,p,m.size);
 return A.map((x,k)=>u*x+v*B[k])
}
function pocketRegions(size=1){return rays.map(([x,z],i)=>({tags:{panel:i},vertices:[[0,0,0],[x*size,0,z*size],[rays[(i+1)%6][0]*size,0,rays[(i+1)%6][1]*size]]}))}
function pocketCommand({from,to,size=1}){
 const kind=to<from?"open-pocket":"squash-waterbomb";
 // Bottom exterior, bottom side sectors, top side sectors, top exterior.
 const order=[5,0,4,1,3,2];
 return {kind,actions:order.map(panel=>({select:{panel},mechanism:validatePocketMechanism({kind:"waterbomb",panel,size,from,to})}))}
}
function auditPocket(compiled,step,{from,to,size=1}){
 let maxRayError=0,minGap=Infinity,maxGap=0,samples=0;
 for(let i=0;i<=128;i++){const t=i/128,f=compiled.sample(step,t),p=from+(to-from)*t;
  for(const q of f){const panel=q.tags.panel;for(const v of q.vertices)maxRayError=Math.max(maxRayError,Math.hypot(...v.p.map((x,k)=>x-pocketPoint(v.uv,{panel,size,from,to},t)[k])))}
  // Gap between the opposite free corner points, at equal X and height.
  const a=pocketRay(2,p,size),b=pocketRay(0,p,size),gap=Math.hypot(...a.map((x,k)=>x-b[k]));minGap=Math.min(minGap,gap);maxGap=Math.max(maxGap,gap);samples++
 }
 const startGap=2*size*Math.cos(from*Math.PI/2),endGap=2*size*Math.cos(to*Math.PI/2);
 return {samples,maxRayError,startGap,endGap,minGap,maxGap,passed:maxRayError<1e-7&&(to<from?endGap>startGap:endGap<startGap)}
}

return {validatePocketMechanism,pocketPoint,pocketRegions,pocketCommand,auditPocket,pocketRay};
})();
const rigid=(()=>{
const {validatePocketMechanism,pocketPoint}=pocketEngine;
// Deterministic rigid-sheet kinematics. Units are chosen by the recipe.
// No rendering, UI, craft-specific names or external dependencies.
// The world-space hinge is evaluated once at the beginning of each command.
const E=1e-9,PI=Math.PI;
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{let l=Math.hypot(...a);if(l<E)throw Error("zero axis");return a.map(x=>x/l)};
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
function rotate(p,o,d,a){const v=sub(p,o),q=cross(d,v),c=Math.cos(a),s=Math.sin(a),k=dot(d,v)*(1-c);return v.map((x,i)=>o[i]+x*c+q[i]*s+d[i]*k)}
function polygonArea(v){let a=0;for(let i=1;i<v.length-1;i++)a+=Math.hypot(...cross(sub(v[i],v[0]),sub(v[i+1],v[0])))/2;return a}
const normal=v=>unit(v.reduce((n,p,i)=>{const c=cross(p,v[(i+1)%v.length]);return n.map((x,j)=>x+c[j])},[0,0,0]));
const area=f=>polygonArea(f.vertices.map(v=>v.p));
const match=(tags,selector)=>Object.entries(selector||{}).every(([k,v])=>tags[k]===v);
function cut(face,plane,sign){
 const d=v=>sign*(dot(plane.normal,v.p)-plane.offset),vertices=[];
 for(let i=0;i<face.vertices.length;i++){let a=face.vertices[i],b=face.vertices[(i+1)%face.vertices.length],x=d(a),y=d(b);if(x>=-E)vertices.push(a);if(x*y< -E*E){let t=x/(x-y);vertices.push({p:mix(a.p,b.p,t),uv:mix(a.uv,b.uv,t)})}}
 const out=vertices.filter((v,i)=>i===0||Math.hypot(...sub(v.p,vertices[i-1].p))>E);if(out.length>1&&Math.hypot(...sub(out[0].p,out.at(-1).p))<E)out.pop();
 return {...face,vertices:out}
}
// A chain is specified root-to-tip in the step-start world frame.
// Applying distal joints first and then their ancestors transports the hinge with the paper.
function validateJoint(a){
 if(!Array.isArray(a.axis)||a.axis.length!==2||a.axis.some(v=>!Array.isArray(v)||v.length!==3||v.some(x=>!Number.isFinite(x)))||!Number.isFinite(a.degrees)||Math.abs(a.degrees)>360)throw Error("invalid hinge");
 if(a.law!==undefined){const l=a.law;if(a.curve!==undefined||l.kind!=="symmetric-reverse"||!Number.isFinite(l.cos)||Math.abs(l.cos)<.1||Math.abs(l.cos)>=1||![-1,1].includes(l.side)||Math.abs(a.degrees+l.side*Math.sign(l.cos)*180)>1e-8)throw Error("invalid reverse fold law")}
 if(a.curve!==undefined){const c=a.curve;if(!Array.isArray(c)||c.length<2||c.length>1025||c.some((v,i)=>!Array.isArray(v)||v.length!==2||!v.every(Number.isFinite)||Math.abs(v[1])>360||(i>0&&v[0]<=c[i-1][0]))||c[0][0]!==0||Math.abs(c[0][1])>1e-9||c.at(-1)[0]!==1||Math.abs(c.at(-1)[1]-a.degrees)>1e-8)throw Error("invalid joint trajectory")}
 return {...a,o:a.axis[0],d:unit(sub(a.axis[1],a.axis[0]))}
}
function validateAction(a){
 if(a.translate!==undefined){if(a.axis||a.joints||a.plane||a.mechanism||a.degrees!==undefined||!Array.isArray(a.translate)||a.translate.length!==3||!a.translate.every(Number.isFinite)||Math.hypot(...a.translate)<E)throw Error("invalid translation");return a}
 if(a.mechanism){if(a.axis||a.joints||a.plane||a.degrees!==undefined)throw Error("mixed mechanism action");return {...a,mechanism:validatePocketMechanism(a.mechanism)}}
 const chain=a.joints!==undefined;
 if(chain&&(!Array.isArray(a.joints)||!a.joints.length||a.joints.length>16||a.plane||a.axis!==undefined||a.degrees!==undefined))throw Error("invalid linked hinge command");
 const joints=chain?a.joints.map(validateJoint):[validateJoint(a)];
 const {o,d}=joints[0];
 if(a.plane){if(a.plane.normal.length!==3||!Number.isFinite(a.plane.offset)||a.plane.normal.some(x=>!Number.isFinite(x))||Math.hypot(...a.plane.normal)<E)throw Error("invalid cut plane");if(Math.abs(dot(a.plane.normal,d))>1e-7||Math.abs(dot(a.plane.normal,o)-a.plane.offset)>1e-7)throw Error("hinge not on cut plane")}
 if(a.stackReference!==undefined&&(!Array.isArray(a.stackReference)||a.stackReference.length!==3||!a.stackReference.every(Number.isFinite)||Math.hypot(...a.stackReference)<E))throw Error("invalid stack reference");
 return {...a,o,d,joints}
}
const jointTravel=j=>j.curve?j.curve.slice(1).reduce((s,v,i)=>s+Math.abs(v[1]-j.curve[i][1]),0):Math.abs(j.degrees);
function angularTravel(a){if(a.translate)return 0;if(a.mechanism)return 360*Math.abs(a.mechanism.to-a.mechanism.from);return a.joints?a.joints.reduce((s,j)=>s+jointTravel(j),0):jointTravel(a)}
function jointAngle(j,t){if(j.law){const {cos,side}=j.law;return t>=1?j.degrees:t<=0?0:-side*2*Math.atan(Math.tan(Math.PI/2*t)/cos)*180/PI}if(!j.curve)return j.degrees*t;const c=j.curve;if(t<=0)return c[0][1];if(t>=1)return c.at(-1)[1];let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m][0]<=t)lo=m;else hi=m}const [a,x]=c[lo],[b,y]=c[hi];return x+(y-x)*(t-a)/(b-a)}

function pose(face,a,t){
 if(!a)return face;
 if(a.translate)return {...face,vertices:face.vertices.map(v=>({uv:v.uv,p:v.p.map((x,i)=>x+a.translate[i]*t)}))};
 if(a.mechanism){const m=a.mechanism,vertices=face.vertices.map(v=>({uv:v.uv,p:pocketPoint(v.uv,m,t)}));const n=normal(vertices.map(v=>v.p));return {...face,vertices,top:n,stackNormal:[0,0,1]}}
 const transform=(p,vector=false)=>{let v=p;for(let i=a.joints.length-1;i>=0;i--){const j=a.joints[i];v=rotate(v,vector?[0,0,0]:j.o,j.d,jointAngle(j,t)*PI/180)}return v};
 return {...face,vertices:face.vertices.map(v=>({uv:v.uv,p:transform(v.p)})),top:transform(face.top,true),stackNormal:a.rotateStackNormal?transform(a.stackReference?unit(a.stackReference):face.stackNormal,true):face.stackNormal}
}
function compileRecipe(recipe){
 if(!recipe.sheets?.length||!recipe.steps?.length)throw Error("empty recipe");
 let state=recipe.sheets.flatMap((sheet,si)=>sheet.regions.map((r,ri)=>({sheet:si,tags:{...r.tags},vertices:r.vertices.map(p=>({p:[...p],uv:[...p]})),top:[...(sheet.up||[0,1,0])],stackNormal:[...(sheet.up||[0,1,0])],material:sheet.material,history:[],layer:ri})));
 const initialArea=state.reduce((n,f)=>n+area(f),0);
 const records=[];
 for(let k=0;k<recipe.steps.length;k++){
  const step=recipe.steps[k],actions=step.actions.map(validateAction),before=state,stay=[],groups=actions.map(()=>[]);
  if(!actions.length)throw Error("empty step "+k);
  for(const f of before){
   const hits=actions.map((a,i)=>match(f.tags,a.select)?i:-1).filter(i=>i>=0);
   if(hits.length>1)throw Error("ambiguous concurrent selector "+k);
   if(!hits.length){stay.push(f);continue}
   const i=hits[0],a=actions[i],m=a.plane?cut(f,a.plane,1):f,b=a.plane?cut(f,a.plane,-1):null;
   if(b&&area(b)>E)stay.push(b);
   if(area(m)>E)groups[i].push({...m,tags:{...m.tags,...a.tag},history:[...m.history,{step:k,action:i}]});
  }
  if(groups.some(g=>!g.length))throw Error("no moving area at step "+k);
  // Translation moves a complete separate sheet; never detach a connected flap.
  for(let i=0;i<actions.length;i++)if(actions[i].translate){const sheets=new Set(groups[i].map(f=>f.sheet));for(const sheet of sheets)if(groups[i].filter(f=>f.sheet===sheet).length!==before.filter(f=>f.sheet===sheet).length)throw Error("translation must move whole sheet") }
  const bottom=[],top=[];
  // Explicit stacking rule: reversing a flat-folded packet preserves physical layer order.
  for(let i=0;i<actions.length;i++){const a=actions[i],g=groups[i].map(f=>({face:f,action:a,index:i}));if(a.reverseOrder)g.reverse();(a.stack==="bottom"?bottom:top).push(...g)}
  const packets=[...bottom,...stay.map(face=>({face,action:null,index:-1})),...top];
  state=packets.map(({face,action},layer)=>({...pose(face,action,1),layer}));
  const total=state.reduce((n,f)=>n+area(f),0);
  if(Math.abs(total-initialArea)>1e-7*Math.max(1,initialArea))throw Error("paper area changed "+k);
  records.push({before,packets,after:state,step});
 }
 function sample(k,u,{splitStart=false}={}){
  if(!Number.isInteger(k)||k<0||k>=records.length||!Number.isFinite(u))throw Error("invalid sample");
  const r=records[k],t=Math.min(1,Math.max(0,u));
  const faces=t<E&&!splitStart?r.before.map(f=>({face:f,action:null,index:-1})):r.packets;
  return faces.map(({face,action,index},layer)=>{const f=pose(face,action,t),v=f.vertices.map(v=>v.p);return {...f,layer,v,normal:normal(v),moving:index>=0,action:index}});
 }
 const compiled={recipe,initialArea,records,sample};
 // Linked commands are admitted only after a sampled material continuity audit.
 if(recipe.steps.some(s=>s.actions.some(a=>a.joints||a.mechanism))){const report=auditRecipe(compiled,Array.from({length:33},(_,i)=>i/32));if(!report.passed)throw Error("linked hinge constraint failed: "+JSON.stringify(report))}
 return compiled
}
// An audit checks local rigidity, area conservation and step continuity in material coordinates.
// It does NOT claim collision-free rigid origami, thickness, elasticity or functional performance.
function auditRecipe(compiled,phases=[0,.125,.25,.5,.75,.875,1]){
 let maxAreaError=0,maxEdgeError=0,maxTransitionError=0,maxSeamError=0,sharedPoints=0,frames=0,missing=0;
 const cross2=(a,b)=>a[0]*b[2]-a[2]*b[0];
 function materialPoint(faces,p,sheet){for(const f of faces.filter(q=>q.sheet===sheet))for(let i=1;i<f.vertices.length-1;i++){let [a,b,c]=[f.vertices[0],f.vertices[i],f.vertices[i+1]],v=sub(b.uv,a.uv),w=sub(c.uv,a.uv),q=sub(p,a.uv),det=cross2(v,w);if(Math.abs(det)<E)continue;let x=cross2(q,w)/det,y=cross2(v,q)/det;if(x>=-1e-7&&y>=-1e-7&&x+y<=1+1e-7)return a.p.map((z,j)=>z+x*(b.p[j]-z)+y*(c.p[j]-z))}return null}
 for(let k=0;k<compiled.records.length;k++){
  for(const u of phases){const f=compiled.sample(k,u);frames++;maxAreaError=Math.max(maxAreaError,Math.abs(f.reduce((a,q)=>a+polygonArea(q.v),0)-compiled.initialArea));for(let a=0;a<f.length;a++)for(let b=a+1;b<f.length;b++)if(f[a].sheet===f[b].sheet){for(const [p,q] of [[f[a],f[b]],[f[b],f[a]]])for(const v of p.vertices)for(let j=0;j<q.vertices.length;j++){const x=q.vertices[j],y=q.vertices[(j+1)%q.vertices.length],d=sub(y.uv,x.uv),l=dot(d,d);if(l<E)continue;const t=dot(sub(v.uv,x.uv),d)/l;if(t< -E||t>1+E)continue;const uv=mix(x.uv,y.uv,t);if(Math.hypot(...sub(v.uv,uv))<1e-7){sharedPoints++;maxSeamError=Math.max(maxSeamError,Math.hypot(...sub(v.p,mix(x.p,y.p,t))))}}} for(const q of f)for(let i=0;i<q.vertices.length;i++){let a=q.vertices[i],b=q.vertices[(i+1)%q.vertices.length];maxEdgeError=Math.max(maxEdgeError,Math.abs(Math.hypot(...sub(a.p,b.p))-Math.hypot(...sub(a.uv,b.uv))))}}
  if(k+1<compiled.records.length){const a=compiled.sample(k,1),b=compiled.sample(k+1,0);for(const f of a){const q=f.vertices.reduce((p,v)=>p.map((x,i)=>x+v.uv[i]/f.vertices.length),[0,0,0]),p=materialPoint(a,q,f.sheet),r=materialPoint(b,q,f.sheet);if(!p||!r)missing++;else maxTransitionError=Math.max(maxTransitionError,Math.hypot(...sub(p,r)))}}
 }
 return {frames,maxAreaError,maxEdgeError,maxTransitionError,maxSeamError,sharedPoints,missing,passed:!missing&&Math.max(maxAreaError,maxEdgeError,maxTransitionError,maxSeamError)<1e-7}
}

return {compileRecipe,auditRecipe,angularTravel,sub,dot,cross,polygonArea,unit,rotate,jointAngle};
})();
const contacts=(()=>{
const {sub,dot,cross,unit,angularTravel}=rigid;
// Zero-thickness convex paper face contact classification; no collision response.
const E=1e-8,add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),norm=a=>Math.hypot(...a);
function bounds(v){return [0,1,2].map(i=>[Math.min(...v.map(p=>p[i])),Math.max(...v.map(p=>p[i]))])}
function overlapBounds(a,b,e){return a.every(([lo,hi],i)=>hi>=b[i][0]-e&&b[i][1]>=lo-e)}
function section(v,dist,axis,e){const points=[];for(let i=0;i<v.length;i++){const j=(i+1)%v.length,a=dist[i],b=dist[j];if(Math.abs(a)<=e)points.push(v[i]);if((a>e&&b< -e)||(a< -e&&b>e))points.push(add(v[i],mul(sub(v[j],v[i]),a/(a-b))))}if(!points.length)return null;const t=points.map(p=>dot(p,axis));return [Math.min(...t),Math.max(...t)]}
const span=(a,b)=>Math.min(a[1],b[1])-Math.max(a[0],b[0]);
function planar(a,b,n,e){ // SAT: positive overlap on all in-plane separating axes means area overlap.
 let contact=false;for(const p of [a,b])for(let i=0;i<p.length;i++){const edge=sub(p[(i+1)%p.length],p[i]),axis=cross(n,edge);if(norm(axis)<=e)continue;const q=unit(axis),range=v=>{let x=v.map(p=>dot(p,q));return [Math.min(...x),Math.max(...x)]},d=span(range(a),range(b));if(d< -e)return "separate";if(d<=e)contact=true}return contact?"boundary-contact":"coplanar-overlap"
}
function classifyFaces(a,b,epsilon=E){
 const A=a.v,B=b.v,n=a.normal,m=b.normal;
 if(!overlapBounds(bounds(A),bounds(B),epsilon))return "separate";
 const da=A.map(p=>dot(sub(p,B[0]),m)),db=B.map(p=>dot(sub(p,A[0]),n));
 const line=cross(n,m),l=norm(line);
 if(l<=epsilon){if(da.some(x=>Math.abs(x)>epsilon))return "separate";return planar(A,B,n,epsilon)}
 const side=d=>Math.min(...d)>epsilon||Math.max(...d)< -epsilon;
 if(side(da)||side(db))return "separate";
 const axis=mul(line,1/l),ra=section(A,da,axis,epsilon),rb=section(B,db,axis,epsilon);
 if(!ra||!rb||span(ra,rb)< -epsilon)return "separate";
 const straddles=d=>Math.min(...d)< -epsilon&&Math.max(...d)>epsilon;
 return straddles(da)&&straddles(db)&&span(ra,rb)>epsilon?"interior-crossing":"boundary-contact"
}
function auditContacts(compiled,{samplesPerHalfTurn=72,maxExamples=16,epsilon=E}={}){
 if(!Number.isInteger(samplesPerHalfTurn)||samplesPerHalfTurn<8||samplesPerHalfTurn>720)throw Error("invalid contact resolution");
 const steps=[],examples=[];let frames=0,pairs=0,crossings=0,overlaps=0,boundaries=0;
 for(let k=0;k<compiled.records.length;k++){
  const degrees=Math.max(...compiled.records[k].step.actions.map(a=>angularTravel(a)));
  const travel=Math.max(0,...compiled.records[k].step.actions.map(a=>a.translate?Math.hypot(...a.translate):0));const divisions=Math.max(8,Math.ceil(degrees/180*samplesPerHalfTurn),Math.ceil(travel*72));let counts={step:k+1,kind:compiled.records[k].step.kind,frames:divisions+1,crossings:0,crossingFrames:0,coplanarOverlaps:0,boundaryContacts:0};
  for(let i=0;i<=divisions;i++){const u=i/divisions,f=compiled.sample(k,u);frames++;let hit=false;for(let a=0;a<f.length;a++)for(let b=a+1;b<f.length;b++){pairs++;const type=classifyFaces(f[a],f[b],epsilon);if(type==="interior-crossing"){hit=true;counts.crossings++;if(examples.length<maxExamples)examples.push({step:k+1,phase:u,faces:[a,b],sheets:[f[a].sheet,f[b].sheet],tags:[f[a].tags,f[b].tags]})}else if(type==="coplanar-overlap")counts.coplanarOverlaps++;else if(type==="boundary-contact")counts.boundaryContacts++}if(hit)counts.crossingFrames++}
  crossings+=counts.crossings;overlaps+=counts.coplanarOverlaps;boundaries+=counts.boundaryContacts;steps.push(counts)
 }
 return {method:"sampled-zero-thickness-convex-faces",frames,pairs,crossings,coplanarOverlaps:overlaps,boundaryContacts:boundaries,steps,examples,passed:crossings===0,limitations:["Discrete sampling; crossings between samples may be missed.","Coplanar overlaps are reported, not validated for stack order or finite thickness.","Boundary contacts are not collision response or friction.","Convex planar faces only."]}
}

return {classifyFaces,auditContacts};
})();
const layersEngine=(()=>{
const {sub,dot,cross,polygonArea}=rigid;const {classifyFaces}=contacts;
// Coplanar contact order at completed fold states; not a finite-thickness solver.
const E=1e-8,add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s);
function canonical(n){let i=0;for(let j=1;j<3;j++)if(Math.abs(n[j])>Math.abs(n[i])+E)i=j;return n[i]<0?mul(n,-1):n}
function center(v){return v.reduce((s,p)=>add(s,mul(p,1/v.length)),[0,0,0])}
function bary(point,poly,key,out){
 for(let j=1;j<poly.length-1;j++){const a=poly[0],b=poly[j],c=poly[j+1],v=sub(b[key],a[key]),w=sub(c[key],a[key]),q=sub(point,a[key]),vv=dot(v,v),ww=dot(w,w),vw=dot(v,w),det=vv*ww-vw*vw;if(Math.abs(det)<1e-15)continue;const x=(dot(q,v)*ww-dot(q,w)*vw)/det,y=(dot(q,w)*vv-dot(q,v)*vw)/det;if(x>=-1e-6&&y>=-1e-6&&x+y<=1+1e-6)return add(a[out],add(mul(sub(b[out],a[out]),x),mul(sub(c[out],a[out]),y)))}
 return null
}
function intersection(a,b,n){
 let p=a.v.slice();const c=center(b.v);
 for(let j=0;j<b.v.length&&p.length;j++){const x=b.v[j],y=b.v[(j+1)%b.v.length],edge=cross(n,sub(y,x));if(Math.hypot(...edge)<E)continue;const s=dot(edge,sub(c,x))>=0?1:-1,dist=v=>s*dot(edge,sub(v,x));const out=[];for(let i=0;i<p.length;i++){const A=p[i],B=p[(i+1)%p.length],da=dist(A),db=dist(B);if(da>=-E)out.push(A);if((da>E&&db< -E)||(da< -E&&db>E))out.push(add(A,mul(sub(B,A),da/(da-db))))}p=out}
 return p.length>=3&&polygonArea(p)>E?p:null
}
function graph(n,edges){
 const out=Array.from({length:n},()=>[]),ind=Array(n).fill(0),rank=Array(n).fill(0);for(const [a,b] of edges){out[a].push(b);ind[b]++}
 const todo=ind.map((v,i)=>v===0?i:-1).filter(i=>i>=0);let seen=0;while(todo.length){const a=todo.shift();seen++;for(const b of out[a]){rank[b]=Math.max(rank[b],rank[a]+1);if(--ind[b]===0)todo.push(b)}}
 return {rank,cycle:seen!==n}
}
function auditLayers(compiled){
 const snapshots=[];let prior=null;
 for(let k=0;k<compiled.records.length;k++){
  const end=compiled.sample(k,1),near=compiled.sample(k,.999,{splitStart:true}),start=compiled.sample(k,0,{splitStart:true}),before=compiled.sample(k,0);
  const parents=start.map(f=>{const uv=center(f.vertices.map(v=>v.uv));return before.findIndex(p=>p.sheet===f.sheet&&bary(uv,p.vertices,"uv","p")!==null)});
  const edges=[],unresolved=[],declaredConflicts=[];let approach=0,inherited=0,overlapPairs=0;
  for(let i=0;i<end.length;i++)for(let j=i+1;j<end.length;j++){
   const a=end[i],b=end[j];if(classifyFaces(a,b)!=="coplanar-overlap")continue;overlapPairs++;const n=canonical(a.normal),poly=intersection(a,b,n);
   if(!poly){unresolved.push({faces:[i,j],reason:"overlap polygon unavailable"});continue}
   const p=center(poly),ua=bary(p,a.vertices,"p","uv"),ub=bary(p,b.vertices,"p","uv");if(!ua||!ub){unresolved.push({faces:[i,j],reason:"material mapping failed"});continue}
   const pa=bary(ua,near[i].vertices,"uv","p"),pb=bary(ub,near[j].vertices,"uv","p");if(!pa||!pb){unresolved.push({faces:[i,j],reason:"approach mapping failed"});continue}
   let d=dot(sub(pb,pa),n),source="approach";
   if(Math.abs(d)>1e-7)approach++;
   else{
    const x=parents[i],y=parents[j],old=prior?.edges.find(e=>e.from===x&&e.to===y||e.from===y&&e.to===x);
    if(old&&start[i].action===start[j].action){
     const previousNormal=canonical(before[x].normal),orient=dot(previousNormal,start[i].normal)*dot(n,a.normal);
     d=(old.from===x?1:-1)*Math.sign(orient);source="inherited";inherited++;
    }else{unresolved.push({faces:[i,j],reason:"simultaneous coplanar arrival or missing prior order"});continue}
   }
   const from=d>0?i:j,to=d>0?j:i;edges.push({from,to,normal:n,source});
   const ref=a.stackNormal||[0,1,0],refB=b.stackNormal||[0,1,0];
   if(Math.abs(dot(ref,n))>.95&&dot(ref,refB)>.95){const declared=(b.layer-a.layer)*Math.sign(dot(ref,n));if(declared*d<0)declaredConflicts.push({faces:[i,j],expected:[from,to]})}
  }
  const g=graph(end.length,edges.map(e=>[e.from,e.to]));
  const result={step:k+1,faceCount:end.length,overlapPairs,approach,inherited,edges,unresolved,declaredConflicts,cycle:g.cycle,ranks:g.rank,depthBound:Math.max(1,...g.rank.map(r=>r+1))};
  snapshots.push(result);prior=result;
 }
 return {method:"coplanar-contact-approach-and-inherited-order",snapshots,overlapPairs:snapshots.reduce((s,x)=>s+x.overlapPairs,0),unresolved:snapshots.reduce((s,x)=>s+x.unresolved.length,0),declaredConflicts:snapshots.reduce((s,x)=>s+x.declaredConflicts.length,0),cycles:snapshots.filter(x=>x.cycle).length,passed:snapshots.every(x=>!x.cycle&&!x.unresolved.length&&!x.declaredConflicts.length)}
}
function thicknessEstimate(compiled,report=auditLayers(compiled)){
 const materials=compiled.recipe.sheets.map(s=>s.material),known=materials.every(m=>Number.isFinite(m.thicknessMm)&&m.thicknessMm>0);const max=known?Math.max(...materials.map(m=>m.thicknessMm)):null;
 return {method:"rank-chain-nominal-thickness-bound",assumed:materials.some(m=>m.thicknessAssumed===true),thicknessMm:materials.map(m=>m.thicknessMm??null),steps:report.snapshots.map(s=>({step:s.step,chainLayers:s.depthBound,nominalChainMm:max===null?null:s.depthBound*max,orderResolved:!s.cycle&&!s.unresolved.length&&!s.declaredConflicts.length})),limitations:["Rank chains are not measured local stack thickness.","No finite thickness hinge deformation or collision response."]}
}
// Kahn painter ordering: enforce confirmed overlap relations, depth only breaks ties.
function orderLayerFaces(faces,snapshot,eye,fallback){
 if(!snapshot||snapshot.cycle||snapshot.faceCount!==faces.length)return [...faces].sort(fallback);
 const n=faces.length,out=Array.from({length:n},()=>[]),ind=Array(n).fill(0);
 for(const e of snapshot.edges){const [a,b]=dot(e.normal,eye)>=0?[e.from,e.to]:[e.to,e.from];out[a].push(b);ind[b]++}
 const todo=ind.map((v,i)=>v===0?i:-1).filter(i=>i>=0),ordered=[];
 while(todo.length){todo.sort((a,b)=>fallback(faces[a],faces[b])||a-b);const a=todo.shift();ordered.push(faces[a]);for(const b of out[a])if(--ind[b]===0)todo.push(b)}
 return ordered.length===n?ordered:[...faces].sort(fallback)
}

return {auditLayers,thicknessEstimate,orderLayerFaces};
})();
const rigidView=(()=>{
const {sub,dot,cross,polygonArea}=rigid;const {auditLayers,orderLayerFaces}=layersEngine;
// Shared visual engine for a compiled rigid-sheet recipe. No recipe IDs or fold geometry.
const E=1e-9,num=x=>+x.toFixed(5),pts=v=>v.map(p=>p.map(num).join(",")).join(" ");
const phases=[0,.125,.25,.375,.5,.625,.75,.875,1];
function basis(az,el){const r=[Math.cos(az),0,-Math.sin(az)],eye=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)];return {r,eye,up:cross(eye,r)}}
function createRigidPresentation(compiled,profiles,options={}){
 if(profiles.length!==compiled.records.length)throw Error("presentation length mismatch");
 const layers=auditLayers(compiled);
 const samples=profiles.map((_,i)=>phases.map(u=>compiled.sample(i,u,{splitStart:true})));
 function quality(k,cam){
  const {r,eye,up}=basis(cam.az,cam.el);
  const projected=qs=>qs.reduce((a,q)=>a+polygonArea(q.v)*Math.abs(dot(q.normal,eye)),0)/Math.max(E,qs.reduce((a,q)=>a+polygonArea(q.v),0));
  let worst=1,mean=0,travel=0,total=0;
  for(const qs of samples[k]){const m=qs.filter(q=>q.moving),f=qs.filter(q=>!q.moving),v=.6*projected(m.length?m:qs)+.4*projected(f.length?f:qs);worst=Math.min(worst,v);mean+=v/samples[k].length}
  const a=samples[k][0],b=samples[k][4],c=samples[k][8];
  for(let i=0;i<a.length;i++)if(a[i].moving)for(let j=0;j<a[i].v.length;j++)for(const v of [sub(b[i].v[j],a[i].v[j]),sub(c[i].v[j],b[i].v[j])]){travel+=Math.hypot(dot(v,r),dot(v,up));total+=Math.hypot(...v)}
  const motion=total>E?travel/total:0;return {worst,mean,motion,score:.42*worst+.33*mean+.25*motion}
 }
 const stepCameras=profiles.map((p,k)=>{const high=p.view==="overhead-oblique",az=p.cameraRange?.az||(high?[-.16,0,.16]:[.75,.95,1.1,1.3]),el=p.cameraRange?.el||(high?[1.06,1.16,1.26]:[.48,.64,.8,.96]);const ranked=az.flatMap(a=>el.map(e=>({az:a,el:e}))).map(c=>({...c,...quality(k,c)})).sort((a,b)=>b.score-a.score);return {az:ranked[0].az,el:ranked[0].el}});
 const cache=new Map();
 function frameBounds(stage,az,el){const key=stage+":"+az.toFixed(5)+":"+el.toFixed(5);if(cache.has(key))return cache.get(key);const {r,up}=basis(az,el),raw=samples[stage].flatMap(q=>q.flatMap(f=>f.v.map(v=>[dot(v,r),dot(v,up)]))),lo=[0,1].map(i=>Math.min(...raw.map(v=>v[i]))),hi=[0,1].map(i=>Math.max(...raw.map(v=>v[i]))),center=lo.map((n,i)=>(n+hi[i])/2),scale=Math.min(options.maxScale??110,420/Math.max(.01,hi[0]-lo[0]),260/Math.max(.01,hi[1]-lo[1]));const frame={center,scale};if(cache.size>128)cache.clear();cache.set(key,frame);return frame}
 function scene(stage,u,cam=stepCameras[stage]){
  const {az,el}=cam,m=compiled.sample(stage,u),{r,eye,up}=basis(az,el),{center,scale}=frameBounds(stage,az,el),pr=v=>[240+(dot(v,r)-center[0])*scale,155-(dot(v,up)-center[1])*scale];
  const depth=q=>q.v.reduce((s,v)=>s+dot(v,eye),0)/q.v.length;
  const samePlane=(a,b)=>Math.abs(dot(a.normal,b.normal))>1-1e-7&&Math.abs(dot(a.normal,sub(b.v[0],a.v[0])))<1e-7;
  const group=options.stackGroup;
  const order=(a,b)=>{if(samePlane(a,b)){
   if(group&&stage>=group.fromStep&&a.tags[group.tag]!==b.tags[group.tag]&&Math.abs(a.normal[group.axis])>.95&&Math.abs(b.normal[group.axis])>.95)return (a.tags[group.tag]-b.tags[group.tag])*(eye[group.axis]>=0?1:-1);
   const ref=a.stackNormal||[0,1,0];return (a.layer-b.layer)*(dot(ref,eye)>=0?1:-1)
  }return depth(a)-depth(b)||a.layer-b.layer};
  let body="";
  for(const q of orderLayerFaces(m,u>=1-E?layers.snapshots[stage]:u<=E&&stage>0?layers.snapshots[stage-1]:null,eye,order)){const facing=dot(q.normal,eye),color=facing>=0?q.material.front:q.material.back,p=q.v.map(pr),shade=.035+.16*(1-Math.abs(facing));body+='<polygon points="'+pts(p)+'" fill="'+color+'" stroke="'+color+'" stroke-width=".36" stroke-linejoin="round"/><polygon points="'+pts(p)+'" fill="#142f3b" opacity="'+num(shade)+'"/>';
   for(let j=0;j<q.v.length;j++){const k=(j+1)%q.v.length,A=q.vertices[j].uv,B=q.vertices[k].uv,c=options.initialCrease,crease=c&&Math.abs(A[c.axis]-c.value)<E&&Math.abs(B[c.axis]-c.value)<E;if(crease&&stage===c.firstStep&&u<.01)continue;if(options.hiddenCreases?.some(h=>(stage<h.beforeStep||stage===h.beforeStep&&h.atStart&&u<1e-9)&&Math.abs(dot(h.normal,A)-h.offset)<1e-8&&Math.abs(dot(h.normal,B)-h.offset)<1e-8))continue;body+='<path d="M'+p[j].map(num).join(",")+'L'+p[k].map(num).join(",")+'" fill="none" stroke="#344c55" stroke-opacity="'+(crease&&stage===c.unfoldStep?.38:.52)+'" stroke-width=".85" stroke-linecap="round"/>'}
  }return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 310"><rect width="480" height="310" fill="#e4eceb"/>'+body+'</svg>'
 }
 return {stepCameras,scene,frameBounds,layerAudit:()=>layers,presentationAudit:k=>({kind:profiles[k].kind,camera:stepCameras[k],...quality(k,stepCameras[k])})}
}

return {createRigidPresentation};
})();
const recipeFactory=(()=>{
const {compileRecipe,auditRecipe}=rigid;const {createRigidPresentation}=rigidView;const {auditContacts}=contacts;const {thicknessEstimate}=layersEngine;
// Compile one recipe into the same model contract consumed by the React player.
function createRecipeModel(recipe,profiles=recipe.steps.map(s=>({kind:s.kind,view:"overhead-oblique",focus:"moving packet",fixed:"remaining paper",target:"hinge alignment"})),options={}){
 const compiled=compileRecipe(recipe),view=createRigidPresentation(compiled,profiles,options);return {steps:recipe.steps.length,camera:view.stepCameras.at(-1),stepCameras:view.stepCameras,presentation:profiles,labels:recipe.steps.map(s=>[s.ko,s.en]),scene:view.scene,audit:()=>auditRecipe(compiled),contactAudit:()=>auditContacts(compiled),layerAudit:view.layerAudit,thicknessEstimate:()=>thicknessEstimate(compiled,view.layerAudit())};
}

return {createRecipeModel};
})();
const recipeData=(()=>{

// A recipe contains material, initial regions and data-only hinge commands.
const W=210/297,K=Math.SQRT2-1,B=.12;
const action=(select,axis,degrees,extra={})=>({select,axis,degrees,...extra});
const zaxis=[[0,0,0],[0,0,1]];
const corner=(s,k)=>action({side:s},[[0,0,0],[s*k,0,1]],s*180,{plane:{normal:[s,0,-k],offset:0},stack:"top",reverseOrder:true});
const wing=s=>action({side:s},[[0,B,0],[0,B,1]],-s*85,{plane:{normal:[0,1,0],offset:B},tag:{wing:true},stack:"top",rotateStackNormal:true});
const step=(kind,ko,en,actions)=>({kind,ko,en,actions});
const dartRecipe={id:"parallel-dart",sheets:[{material:{front:"#528EB5",back:"#F5E6CD",widthMm:210,heightMm:297,thicknessMm:.1,thicknessAssumed:true},regions:[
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
const creaseRecipe={id:"engine-crease-test",sheets:[{material:{front:"#91B4A0",back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true},regions:[{tags:{},vertices:[[-1,0,-1],[-1,0,1],[1,0,1],[1,0,-1]]}]}],steps:[
step("align-corner","모서리 접기","Fold corner",[action({},[[0,0,-1],[1,0,0]],180,{plane:{normal:[1,0,-1],offset:1},tag:{flap:true},reverseOrder:true})]),
step("unfold","펼치기","Unfold",[action({flap:true},[[0,0,-1],[1,0,0]],-180,{reverseOrder:true})])
]};

const dartPresentation=[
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

const dartVisual={initialCrease:{axis:0,value:0,firstStep:0,unfoldStep:1},stackGroup:{tag:"side",fromStep:6,axis:0}};

// Authoring shorthand for flat corner folds. Converts paper-local 2D crease data to world hinge commands.
const flatRecipe=spec=>({id:spec.id,sheets:[{material:{...spec.material,thicknessMm:.1,thicknessAssumed:true},regions:[{tags:{},vertices:[...spec.paper].reverse().map(([x,z])=>[x,0,z])}]}],steps:spec.steps.map(o=>{const [x,z]=o.a,[X,Z]=o.b,normal=[-o.side*(Z-z),0,o.side*(X-x)];return step("align-corner",o.ko,o.en,[action({},[[x,0,z],[X,0,Z]],-o.side*180,{plane:{normal,offset:normal[0]*x+normal[2]*z},reverseOrder:true})])})});
const flatRecipes=[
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

return {dartRecipe,dartPresentation,dartVisual,creaseRecipe,flatRecipes};
})();
const hingeSolver=(()=>{
const {rotate,unit,sub}=rigid;
// Bounded damped least-squares solver for authoring explicit hinge-chain endpoints.
// All angles are degrees. It solves point targets, not contact forces or closed-loop trajectories.
const RAD=Math.PI/180, finite3=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function chainPoint(point,joints,angles){
 let p=[...point];for(let i=joints.length-1;i>=0;i--){const j=joints[i],a=j.variable===undefined?j.degrees:angles[j.variable];p=rotate(p,j.axis[0],unit(sub(j.axis[1],j.axis[0])),a*RAD)}return p
}
function linear(A,b){
 const n=b.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(M[i][k])>Math.abs(M[p][k]))p=i;if(Math.abs(M[p][k])<1e-15)return null;[M[k],M[p]]=[M[p],M[k]];const d=M[k][k];for(let j=k;j<=n;j++)M[k][j]/=d;for(let i=0;i<n;i++)if(i!==k){const f=M[i][k];for(let j=k;j<=n;j++)M[i][j]-=f*M[k][j]}}
 return M.map(r=>r[n])
}
function solveHingeTargets(spec,{tolerance=1e-9,maxIterations=160}={}){
 const {variables,targets}=spec;
 if(!Array.isArray(variables)||!variables.length||variables.length>16||!Array.isArray(targets)||!targets.length||targets.length>64||!Number.isFinite(tolerance)||tolerance<=0||!Number.isInteger(maxIterations)||maxIterations<1||maxIterations>1000)throw Error("invalid constraint specification");
 for(const v of variables)if(![v.min,v.max,v.initial].every(Number.isFinite)||v.min>v.max||v.min< -360||v.max>360||v.initial<v.min||v.initial>v.max)throw Error("invalid joint limits");
 for(const t of targets){
  if(!finite3(t.point)||!finite3(t.target)||!Array.isArray(t.joints)||t.joints.length>16||!Number.isFinite(t.weight??1)||(t.weight??1)<=0)throw Error("invalid point target");
  for(const j of t.joints){if(!Array.isArray(j.axis)||j.axis.length!==2||!j.axis.every(finite3)||Math.hypot(...sub(j.axis[0],j.axis[1]))<1e-9|| (j.variable===undefined?(!Number.isFinite(j.degrees)||Math.abs(j.degrees)>360):(!Number.isInteger(j.variable)||j.variable<0||j.variable>=variables.length)))throw Error("invalid target joint")}
 }
 const residual=x=>targets.flatMap(t=>sub(chainPoint(t.point,t.joints,x),t.target).map(v=>v*Math.sqrt(t.weight??1)));
 const maxError=x=>Math.max(...targets.map(t=>Math.hypot(...sub(chainPoint(t.point,t.joints,x),t.target))));
 const norm2=r=>r.reduce((s,v)=>s+v*v,0);
 let x=variables.map(v=>v.initial),r=residual(x),cost=norm2(r),lambda=1e-5,iterations=0;
 for(;iterations<maxIterations&&maxError(x)>tolerance;iterations++){
  const n=x.length,cols=x.map((v,i)=>{const h=1e-3,lo=Math.max(variables[i].min,v-h),hi=Math.min(variables[i].max,v+h);if(hi-lo<1e-12)return r.map(()=>0);const a=x.slice(),b=x.slice();a[i]=lo;b[i]=hi;const ra=residual(a),rb=residual(b);return rb.map((z,j)=>(z-ra[j])/(hi-lo))});
  const A=cols.map((a,i)=>cols.map((b,j)=>a.reduce((s,v,k)=>s+v*b[k],0)+(i===j?lambda:0))),g=cols.map(a=>-a.reduce((s,v,k)=>s+v*r[k],0)),delta=linear(A,g);
  if(!delta)break;
  const trial=x.map((v,i)=>clamp(v+clamp(delta[i],-25,25),variables[i].min,variables[i].max)),next=residual(trial),c=norm2(next);
  if(c<cost){x=trial;r=next;cost=c;lambda=Math.max(1e-14,lambda*.3)}else{lambda=Math.min(1e12,lambda*10);if(lambda===1e12)break}
 }
 const error=maxError(x);return {converged:error<=tolerance,angles:x,maxError:error,iterations,weightedSquaredError:cost,method:"bounded-damped-least-squares"};
}
function resolveHingeTargets(spec,options){const result=solveHingeTargets(spec,options);if(!result.converged)throw Error("hinge target not reached: "+JSON.stringify(result));return result}

// Offline trajectory authoring: continuation uses the preceding solution as a seed.
// Curves are verified at interpolation probes; this is not an all-time proof.
function targetAtPhase(t,u){
 const q=t.progress==="ease-in"?u*u:t.progress==="smooth"?u*u*(3-2*u):u;
 return t.start.map((v,i)=>v+(t.target[i]-v)*q)
}
function solveHingeTrajectory(spec,{tolerance=1e-4,nodeTolerance=1e-9,minSegments=32,maxSegments=512,maxJointStep=15}={}){
 const {variables,targets}=spec;
 if(!Array.isArray(targets)||targets.some(t=>!finite3(t.start)||!["linear","ease-in","smooth",undefined].includes(t.progress))||!Array.isArray(variables)||variables.some(v=>!Number.isFinite(v.seed)||v.min>0||v.max<0||v.initial!==0)||!Number.isInteger(minSegments)||!Number.isInteger(maxSegments)||minSegments<2||maxSegments<minSegments||maxSegments>1024||!Number.isFinite(tolerance)||tolerance<=0||!Number.isFinite(nodeTolerance)||nodeTolerance<=0||nodeTolerance>tolerance||!Number.isFinite(maxJointStep)||maxJointStep<=0)throw Error("invalid trajectory specification");
 const at=(u,seed)=>({variables:variables.map((v,i)=>({...v,initial:clamp(seed[i],v.min,v.max)})),targets:targets.map(t=>({...t,target:targetAtPhase(t,u)}))});
 const zeros=variables.map(()=>0),start=solveHingeTargets(at(0,zeros),{tolerance:nodeTolerance});
 if(!start.converged||start.angles.some(a=>Math.abs(a)>1e-8))return {converged:false,reason:"start pose mismatch"};
 const errorAt=(u,angles)=>Math.max(...targets.map(t=>Math.hypot(...sub(chainPoint(t.point,t.joints,angles),targetAtPhase(t,u)))));
 let last=null;
 for(let n=minSegments;;n=Math.min(n*2,maxSegments)){
  const nodes=[{u:0,angles:zeros}],failures=[];let iterations=0,peakStep=0;
  for(let i=1;i<=n;i++){
   const prev=nodes[i-1].angles,prev2=i>1?nodes[i-2].angles:zeros,seed=i===1?variables.map(v=>v.seed/n):prev.map((v,j)=>v+v-prev2[j]);
   const res=solveHingeTargets(at(i/n,seed),{tolerance:nodeTolerance});iterations+=res.iterations;
   if(!res.converged){failures.push({u:i/n,maxError:res.maxError});break}
   peakStep=Math.max(peakStep,...res.angles.map((v,j)=>Math.abs(v-prev[j])));nodes.push({u:i/n,angles:res.angles})
  }
  let maxProbeError=0,probes=0;
  if(!failures.length)for(let i=0;i<n;i++)for(const t of [.25,.5,.75]){const a=nodes[i],b=nodes[i+1],u=(i+t)/n,angles=a.angles.map((v,j)=>v+(b.angles[j]-v)*t);maxProbeError=Math.max(maxProbeError,errorAt(u,angles));probes++}
  const converged=!failures.length&&maxProbeError<=tolerance&&peakStep<=maxJointStep;
  last={converged,segments:n,probes,maxProbeError,peakStep,iterations,failures,nodes,method:"sampled-continuation-with-interpolation-check"};
  if(converged||n===maxSegments)return last;
 }
}
function resolveHingeTrajectory(spec,options){const r=solveHingeTrajectory(spec,options);if(!r.converged)throw Error("hinge trajectory not reached: "+JSON.stringify({segments:r.segments,reason:r.reason,failures:r.failures,maxProbeError:r.maxProbeError,peakStep:r.peakStep}));return r}
function trajectoryCurve(r,index,{reverse=false}={}){if(!r.converged||!Number.isInteger(index)||index<0||index>=r.nodes[0].angles.length)throw Error("invalid trajectory curve");const end=r.nodes.at(-1).angles[index];return reverse?[...r.nodes].reverse().map(n=>[1-n.u,n.angles[index]-end]):r.nodes.map(n=>[n.u,n.angles[index]])}

return {solveHingeTargets,resolveHingeTargets,chainPoint,resolveHingeTrajectory,solveHingeTrajectory,trajectoryCurve,targetAtPhase};
})();
const linkedData=(()=>{
const {resolveHingeTargets,chainPoint,resolveHingeTrajectory,trajectoryCurve}=hingeSolver;
// Authoring target: free edge of a three-panel pleat meets a specified position.
// Limits select the intended mountain/valley branch; the solver computes angles.
const joint=(x,degrees,y=0)=>({axis:[[x,y,0],[x,y,1]],degrees});
const packet=(panel,joints)=>({select:{panel},joints,rotateStackNormal:true});
const axes=[{axis:[[0,0,0],[0,0,1]],variable:0},{axis:[[1,0,0],[1,0,1]],variable:1}];
const pleatTarget={variables:[{min:10,max:85,initial:35},{min:-160,max:-20,initial:-70}],targets:[{point:[2,0,0],target:[1,0,0],joints:axes}]};
const pleatSolution=resolveHingeTargets(pleatTarget);
const pleatPath={variables:[{min:0,max:85,initial:0,seed:60},{min:-160,max:0,initial:0,seed:-120}],targets:[{point:[2,0,0],start:[2,0,0],target:[1,0,0],progress:"ease-in",joints:axes}]};
const pleatTrajectory=resolveHingeTrajectory(pleatPath);
const angles=pleatTrajectory.nodes.at(-1).angles,[a,b]=angles,p=chainPoint([1,0,0],[axes[0]],angles);
const curved=(x,degrees,index,y=0,reverse=false)=>({...joint(x,degrees,y),curve:trajectoryCurve(pleatTrajectory,index,{reverse})});
const root=curved(0,a,0),tip=curved(1,b,1);
const linkedPleatRecipe={id:"linked-pleat-test",sheets:[{material:{front:"#659985",back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true},regions:[-1,0,1].map((x,i)=>({tags:{panel:i},vertices:[[x,0,0],[x,0,1],[x+1,0,1],[x+1,0,0]]}))}],steps:[
 {kind:"linked-pleat",ko:"두 접기 축을 연동해 주름 만들기",en:"Fold two linked hinges",actions:[packet(1,[root]),packet(2,[root,tip])]},
 {kind:"linked-unfold",ko:"연동된 주름 펼치기",en:"Unfold linked pleats",actions:[packet(1,[curved(0,-a,0,0,true)]),packet(2,[curved(0,-a,0,0,true),curved(p[0],-b,1,p[1],true)])]}
]};
const linkedProfiles=linkedPleatRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:"two moving panels",fixed:"base panel",target:"continuous hinge chain",cameraRange:{az:[.1,.3,.5,.7],el:[.55,.75,.95]}}));

return {linkedPleatRecipe,linkedProfiles,pleatTarget,pleatSolution,pleatPath,pleatTrajectory};
})();
const reverseEngine=(()=>{
const {dot,sub}=rigid;
// Exact symmetric reverse fold of one four-crease vertex. No cuts or deformation.
function reverseFoldCommand({creaseSlope,sideTag="side",partTag="part"}){
 if(!Number.isFinite(creaseSlope)||Math.abs(creaseSlope)<.2||Math.abs(creaseSlope)>5)throw Error("invalid reverse-fold geometry");
 const cos=creaseSlope/Math.hypot(1,creaseSlope),mode=cos>0?"inside":"outside";
 const axis=[[0,0,0],[0,0,1]],actions=[];
 for(const side of [-1,1]){
  const root={axis,degrees:side*90},diagonal={axis:[[0,0,0],[side,0,creaseSlope]],degrees:-side*Math.sign(cos)*180,law:{kind:"symmetric-reverse",cos,side}};
  // All final layer references point in +X; they are not the paper face normals.
  actions.push({select:{[sideTag]:side,[partTag]:"body"},joints:[root],rotateStackNormal:true,stackReference:[0,-side,0]},
  {select:{[sideTag]:side,[partTag]:"tip"},joints:[root,diagonal],rotateStackNormal:true,stackReference:[0,side,0]})
 }
 const order=mode==="inside"?[0,1,3,2]:[1,0,2,3];
 return {kind:mode+"-reverse-fold",actions:order.map(i=>actions[i]),mode,creaseSlope};
}
function auditReverseBranch(compiled,step,{mode,sideTag="side",partTag="part"}){
 let minMargin=Infinity,maxCenterError=0,samples=0;
 for(let i=1;i<128;i++){
  const f=compiled.sample(step,i/128),tips=f.filter(q=>q.tags[partTag]==="tip"),body=f.filter(q=>q.tags[partTag]==="body");
  if(tips.length!==2||body.length!==2)throw Error("reverse audit requires four panels");
  const centers=tips.map(q=>q.vertices.reduce((a,b)=>b.uv[2]>a.uv[2]+1e-8||Math.abs(b.uv[2]-a.uv[2])<1e-8&&Math.abs(b.uv[0])<Math.abs(a.uv[0])?b:a));
  maxCenterError=Math.max(maxCenterError,Math.hypot(...sub(centers[0].p,centers[1].p)));
  for(const t of tips){const side=t.tags[sideTag],b=body.find(q=>q.tags[sideTag]===side),c=centers[tips.indexOf(t)].p,n=b.normal;const exterior=side*n[0]>=0?n:n.map(x=>-x);const d=dot(sub(c,b.v[0]),exterior);minMargin=Math.min(minMargin,mode==="inside"?-d:d)}
  samples++
 }
 return {mode,samples,minMargin,maxCenterError,passed:minMargin> -1e-7&&maxCenterError<1e-7}
}

return {reverseFoldCommand,auditReverseBranch};
})();
const reverseData=(()=>{
const {reverseFoldCommand}=reverseEngine;
// Independent research models, one intact rectangular sheet per model.
const axis=[[0,0,0],[0,0,1]],Z=1.5;
const region=(side,part,v)=>({tags:{side,part},vertices:side===1?v:[...v].reverse().map(([x,y,z])=>[-x,y,z])});
const center=degrees=>[-1,1].map(s=>({select:{side:s},axis,degrees:s*degrees,rotateStackNormal:true}));
function makeReverseRecipe(slope){
 if(Math.abs(slope)>=Z)throw Error("crease must meet the side edge");
 const c=reverseFoldCommand({creaseSlope:slope}),id=c.mode+"-reverse-test";
 return {id,sheets:[{material:{front:"#548CB3",back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true},regions:[-1,1].flatMap(s=>[
 region(s,"body",[[0,0,-Z],[0,0,0],[1,0,slope],[1,0,-Z]]),
 region(s,"tip",[[0,0,0],[0,0,Z],[1,0,Z],[1,0,slope]])
 ])}],steps:[
 {kind:"center-fold",ko:"가운데로 접기",en:"Fold the center",actions:center(90)},
 {kind:"open-preparation",ko:"종이를 펼쳐 접을 공간 만들기",en:"Open the paper",actions:center(-90)},
 {...c,ko:c.mode==="inside"?"끝부분을 안쪽으로 접기":"끝부분을 바깥쪽으로 감싸 접기",en:c.mode==="inside"?"Reverse the tip inside":"Wrap the tip outside"}
 ]};
}
const reverseRecipes=[makeReverseRecipe(1),makeReverseRecipe(-1)];
const reverseProfiles=recipe=>recipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:s.kind.includes("reverse")?"tip panels":"center crease",fixed:"hinge vertex",target:"shared tip and layer relation",cameraRange:{az:[.55,.8,1.05,1.3],el:[.35,.55,.75]}}));
const reverseVisual=recipe=>({hiddenCreases:[{normal:[1,0,0],offset:0,beforeStep:0,atStart:true},...[-1,1].map(s=>({normal:[-s*recipe.steps[2].creaseSlope,0,1],offset:0,beforeStep:2,atStart:true}))]});

return {reverseRecipes,makeReverseRecipe,reverseProfiles,reverseVisual};
})();
const pocketData=(()=>{
const {pocketRegions,pocketCommand}=pocketEngine;
function makePocketRecipe(size=1,opening=.55){
 if(!Number.isFinite(opening)||opening<=0||opening>=1)throw Error("invalid pocket opening");
 const step=(from,to,ko,en)=>({...pocketCommand({from,to,size}),ko,en});
 return {id:"waterbomb-pocket-test",sheets:[{material:{front:"#659985",back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true},regions:pocketRegions(size)}],steps:[
 step(0,1,"양옆을 안으로 모아 삼각 기본형 만들기","Collapse into triangle base"),
 step(1,opening,"겹친 종이 사이를 벌리기","Open the pocket"),
 step(opening,1,"양옆을 모아 눌러 접기","Collapse the pocket flat")
 ]}
}
const pocketRecipe=makePocketRecipe();
const pocketProfiles=pocketRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:"six connected panels",fixed:"center vertex",target:"pocket opening and flat collapse",cameraRange:{az:[.45,.7,.95,1.2],el:[.35,.55,.75]}}));
const pocketVisual={hiddenCreases:[{normal:[1,0,0],offset:0,beforeStep:0,atStart:true},{normal:[0,0,1],offset:0,beforeStep:0,atStart:true},{normal:[1,0,1],offset:0,beforeStep:0,atStart:true},{normal:[1,0,-1],offset:0,beforeStep:0,atStart:true}]};

return {makePocketRecipe,pocketRecipe,pocketProfiles,pocketVisual};
})();
const assemblyEngine=(()=>{
const {dot,sub,unit}=rigid;
// Straight insertion into an open, prismatic two-wall folded channel.
// The channel is not a closed pouch or a locking mechanism.
const E=1e-8,finite3=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
function insertCommand({select,direction,depth,ko="종이를 벌어진 층 사이에 끼우기",en="Slide the paper between the layers"}){
 if(!select||!Object.keys(select).length||!finite3(direction)||!Number.isFinite(depth)||depth<=0||Math.hypot(...direction)<E)throw Error("invalid insertion command");
 return {kind:"insert",ko,en,actions:[{select,translate:unit(direction).map(x=>x*depth)}]}
}
const span=(vertices,i)=>[Math.min(...vertices.map(v=>v[i])),Math.max(...vertices.map(v=>v[i]))];
const match=(tags,selector)=>Object.entries(selector).every(([k,v])=>tags[k]===v);
// Frame is orthonormal; depth increases inward from the open mouth.
function auditInsertion(compiled,step,{origin,widthAxis,heightAxis,depthAxis,left,right,insert,unitsMm=50,minDepth=.2,samples=128}){
 if(![origin,widthAxis,heightAxis,depthAxis].every(finite3)||![left,right,insert].every(v=>v&&Object.keys(v).length)||!Number.isFinite(unitsMm)||unitsMm<=0||!Number.isFinite(minDepth)||minDepth<=0||!Number.isInteger(samples)||samples<8||samples>1024)throw Error("invalid insertion frame");
 const axes=[widthAxis,heightAxis,depthAxis].map(unit);if(Math.abs(dot(axes[0],axes[1]))>E||Math.abs(dot(axes[0],axes[2]))>E||Math.abs(dot(axes[1],axes[2]))>E)throw Error("non-orthogonal insertion frame");
 const local=p=>axes.map(a=>dot(sub(p,origin),a)),thickness=f=>{const v=f.material.thicknessMm;if(!Number.isFinite(v)||v<=0)throw Error("missing thickness");return v/unitsMm};
 let minClearance=Infinity,maxDepth=0,initialDepth=0,prevDepth=0,violations=[],engaged=0;
 for(let i=0;i<=samples;i++){
  const f=compiled.sample(step,i/samples),walls=[left,right].map(s=>f.filter(q=>match(q.tags,s))),cards=f.filter(q=>match(q.tags,insert));
  if(walls.some(w=>w.length!==1)||cards.length!==1)throw Error("insertion audit requires two single walls and one insert face");
  const [a,b]=walls.map(w=>w[0]),c=cards[0];if(a.sheet!==b.sheet||c.sheet===a.sheet)throw Error("invalid sheet membership");
  const A=a.v.map(local),B=b.v.map(local),C=c.v.map(local),nA=axes.map(x=>dot(a.normal,x)),nB=axes.map(x=>dot(b.normal,x)),nC=axes.map(x=>dot(c.normal,x));
  if(Math.abs(nA[0])<E||Math.abs(nB[0])<E||Math.abs(nA[2])>E||Math.abs(nB[2])>E||Math.abs(nC[0])<1-E)throw Error("unsupported channel or insert orientation");
  const hA=span(A,1),hB=span(B,1),dA=span(A,2),dB=span(B,2),h=span(C,1),d=span(C,2),mouth=Math.max(dA[0],dB[0]),back=Math.min(dA[1],dB[1]),depth=Math.max(0,Math.min(back,d[1])-Math.max(mouth,d[0]));
  if(i===0)initialDepth=depth;maxDepth=Math.max(maxDepth,depth);if(depth+E<prevDepth)violations.push({phase:i/samples,kind:"retraction"});prevDepth=depth;
  if(d[1]>back+E)violations.push({phase:i/samples,kind:"beyond-channel"});
  if(depth<=E)continue;engaged++;
  if(h[0]<Math.max(hA[0],hB[0])-E||h[1]>Math.min(hA[1],hB[1])+E)violations.push({phase:i/samples,kind:"height-outside"});
  for(const v of C){const wallX=(P,n)=>P[0][0]-(n[1]*(v[1]-P[0][1])+n[2]*(v[2]-P[0][2]))/n[0];const low=wallX(A,nA),high=wallX(B,nB),clearance=Math.min(v[0]-low-thickness(a)/(2*Math.abs(nA[0])),high-v[0]-thickness(b)/(2*Math.abs(nB[0])))-thickness(c)/2;minClearance=Math.min(minClearance,clearance);if(clearance< -E)violations.push({phase:i/samples,kind:"insufficient-clearance"})}
 }
 if(initialDepth>E)violations.push({kind:"already-inserted"});
 if(prevDepth<minDepth-E)violations.push({kind:"insufficient-depth"});
 return {samples:samples+1,engaged,initialDepth,finalDepth:prevDepth,maxDepth,minClearanceMm:Number.isFinite(minClearance)?minClearance*unitsMm:null,violations:violations.slice(0,16),violationCount:violations.length,passed:!violations.length&&engaged>0,limitations:["Open prismatic channel with two planar walls and one planar insert.","No friction, retention or physical lock; thickness is nominal."]}
}

return {insertCommand,auditInsertion};
})();
const assemblyData=(()=>{
const {insertCommand}=assemblyEngine;
// Two independent sheets: a V-shaped receiver and a flat insert.
// Normalized unit = 50 mm. The receiver is not represented as a closed pouch.
function makeAssemblyRecipe({angle=75,lower=.35,upper=.8,travel=1.4,offset=0}={}){
 if(!Number.isFinite(angle)||angle<=0||angle>=90||![lower,upper,travel,offset].every(Number.isFinite)||lower<0||upper<=lower||travel<=0)throw Error("invalid assembly geometry");
 const material=(front)=>({front,back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true});
 const rect=(x0,x1,z0,z1,y=0)=>[[x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0]];
 const axis=[[0,0,0],[0,0,1]];
 return {id:"paper-insert-test",sheets:[{material:material("#659985"),regions:[{tags:{part:"receiver",side:-1},vertices:rect(-1,0,0,2)},{tags:{part:"receiver",side:1},vertices:rect(0,1,0,2)}]},{material:material("#548CB3"),regions:[{tags:{part:"insert"},vertices:rect(lower,upper,2.4,3.8,-offset)}]}],steps:[
 {kind:"open-channel",ko:"받침 종이 양쪽을 접어 공간 만들기",en:"Fold the receiver into an open channel",actions:[-1,1].map(side=>({select:{part:"receiver",side},axis,degrees:side*angle,rotateStackNormal:true}))},
 {kind:"align-insert",ko:"끼울 종이를 세워 입구에 맞추기",en:"Turn the insert upright",actions:[{select:{part:"insert"},axis,degrees:90,rotateStackNormal:true}]},
 insertCommand({select:{part:"insert"},direction:[0,0,-1],depth:travel})
 ]}
}
const assemblyRecipe=makeAssemblyRecipe();
const assemblyFrame={origin:[0,0,2],widthAxis:[1,0,0],heightAxis:[0,1,0],depthAxis:[0,0,-1],left:{part:"receiver",side:-1},right:{part:"receiver",side:1},insert:{part:"insert"},unitsMm:50,minDepth:.8};
const assemblyProfiles=assemblyRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:s.kind==="insert"?"insert and channel mouth":"moving paper",fixed:"receiver",target:"insertion clearance",cameraRange:{az:[.5,.8,1.1,1.4],el:[.35,.55,.75]}}));
const assemblyVisual={hiddenCreases:[{normal:[1,0,0],offset:0,beforeStep:0,atStart:true}]};

return {makeAssemblyRecipe,assemblyRecipe,assemblyFrame,assemblyProfiles,assemblyVisual};
})();
const retentionEngine=(()=>{
const {unit,sub,dot}=rigid;const {classifyFaces}=contacts;
// Directional geometric retention: test straight extraction of a whole sheet
// against a specified folded gate. Does not model friction, force or all escape paths.
const finite3=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
const match=(f,q)=>Object.entries(q).every(([k,v])=>f.tags[k]===v);
function gateCommand({select,axis,degrees,open=false}){
 if(!select||!Object.keys(select).length||!Array.isArray(axis)||axis.length!==2||!axis.every(finite3)||Math.hypot(...sub(axis[0],axis[1]))<1e-9||!Number.isFinite(degrees)||Math.abs(degrees)<1e-9||Math.abs(degrees)>180)throw Error("invalid gate command");
 return {kind:open?"unlock-gate":"lock-gate",ko:open?"막는 날개를 다시 열기":"입구의 날개를 접어 막기",en:open?"Open the retaining flap":"Fold the retaining flap",actions:[{select,axis,degrees,rotateStackNormal:true}]}
}
function auditRetention(compiled,step,{insert,gate,direction,distance,samples=256,expectedBlocked=true}){
 if(!insert||!Object.keys(insert).length||!gate||!Object.keys(gate).length||!finite3(direction)||Math.hypot(...direction)<1e-9||!Number.isFinite(distance)||distance<=0||!Number.isInteger(samples)||samples<16||samples>4096)throw Error("invalid retention probe");
 const end=compiled.sample(step,1),moving=end.filter(f=>match(f,insert)),gates=end.filter(f=>match(f,gate));
 if(!moving.length||!gates.length||new Set(moving.map(f=>f.sheet)).size!==1||moving.length!==end.filter(f=>f.sheet===moving[0].sheet).length||gates.some(g=>g.sheet===moving[0].sheet))throw Error("retention requires a complete independent insert and separate gate");
 const fixed=end.filter(f=>f.sheet!==moving[0].sheet),dir=unit(direction);
 let blockedSamples=0,firstBlocked=null,gateCrossings=0,otherCrossings=0,initialCrossings=0;
 for(let i=0;i<=samples;i++){let blocked=false;for(const f of moving){const moved={...f,v:f.v.map(p=>p.map((v,j)=>v+dir[j]*distance*i/samples))};for(const g of fixed){if(classifyFaces(moved,g)!=="interior-crossing")continue;if(i===0)initialCrossings++;if(gates.includes(g)){gateCrossings++;blocked=true}else otherCrossings++}}if(blocked){blockedSamples++;if(firstBlocked===null)firstBlocked=distance*i/samples}}
 const isBlocked=blockedSamples>0;
 return {samples:samples+1,expectedBlocked,isBlocked,blockedSamples,firstBlocked,gateCrossings,otherCrossings,initialCrossings,passed:!initialCrossings&&!otherCrossings&&isBlocked===expectedBlocked,limitations:["Only the prescribed straight extraction direction is tested.","Sampled zero-thickness surfaces; no force, friction, elasticity or global escape proof."]}
}

return {gateCommand,auditRetention};
})();
const retentionData=(()=>{
const {makeAssemblyRecipe,assemblyFrame}=assemblyData;const {gateCommand}=retentionEngine;
// Two sheets, with one folded receiver flap acting as a directional stop.
function makeRetentionRecipe({angle=75,flapLength=.5,travel=1.85}={}){
 if(!Number.isFinite(flapLength)||flapLength<=0||flapLength>.8)throw Error("invalid gate length");
 const r=makeAssemblyRecipe({angle,travel}),a=angle*Math.PI/180,axis=[[0,0,2],[-Math.cos(a),Math.sin(a),2]];
 r.id="paper-retention-test";
 r.sheets[0].regions.push({tags:{part:"receiver",side:-1,gate:true},vertices:[[-1,0,2],[-1,0,2+flapLength],[0,0,2+flapLength],[0,0,2]]});
 // Give wall and gate distinct tags; the initial fold selects both.
 r.steps.push(gateCommand({select:{gate:true},axis,degrees:90}),gateCommand({select:{gate:true},axis,degrees:-90,open:true}),{kind:"extract",ko:"끼운 종이를 다시 빼기",en:"Remove the insert",actions:[{select:{part:"insert"},translate:[0,0,travel]}]});
 return r
}
const retentionRecipe=makeRetentionRecipe();
const retentionProbe={insert:{part:"insert"},gate:{gate:true},direction:[0,0,1],distance:1.85};
const retentionProfiles=retentionRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:s.kind.includes("gate")?"retaining flap and mouth":"moving paper",fixed:"receiver",target:"directional retention",cameraRange:{az:[.45,.75,1.05,1.35],el:[.35,.55,.75]}}));
const retentionVisual={hiddenCreases:[{normal:[1,0,0],offset:0,beforeStep:0,atStart:true},{normal:[0,0,1],offset:2,beforeStep:3,atStart:true}]};

return {makeRetentionRecipe,retentionRecipe,retentionProbe,retentionProfiles,retentionVisual};
})();
const dart=(()=>{
const {compileRecipe,auditRecipe}=rigid;const {createRigidPresentation}=rigidView;const {dartRecipe,dartPresentation,dartVisual}=recipeData;const {auditContacts}=contacts;const estimateThickness=layersEngine.thicknessEstimate;
// Data-only dart recipe; common kinematics and visual engines drive the app.
const design={id:dartRecipe.id,ko:"평행 날개 다트 비행기",en:"Parallel-wing dart",steps:dartRecipe.steps.length,materials:"A4 80g/㎡ 종이 한 장",goal:"접힌 두꺼운 앞부분, 평행 날개 접기선과 약 5도 상반각을 적용한 무접착 활공 후보. 비행 성능은 실측 전."};
const labels=dartRecipe.steps.map(s=>[s.ko,s.en]);
const presentation=dartPresentation;
const compiled=compileRecipe(dartRecipe);
const view=createRigidPresentation(compiled,presentation,dartVisual);
const stepCameras=view.stepCameras;
const scene=view.scene;
const presentationAudit=view.presentationAudit;
const mesh=(stage,u)=>compiled.sample(stage,u);
const physicsAudit=()=>auditRecipe(compiled);
const contactAudit=()=>auditContacts(compiled);
const layerAudit=view.layerAudit;
const thicknessEstimate=()=>estimateThickness(compiled,view.layerAudit());
function paperSVG(front){const m=dartRecipe.sheets[0].material;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm"><rect width="210" height="297" fill="'+(front?m.front:m.back)+'"/></svg>'}

return {design,labels,scene,paperSVG,stepCameras,presentation,presentationAudit,physicsAudit,contactAudit,layerAudit,thicknessEstimate};
})();
const {flatRecipes}=recipeData;const {linkedPleatRecipe,linkedProfiles}=linkedData;const {createRecipeModel}=recipeFactory;
const plane=(()=>{
// Legacy dart geometry extracted from its old HTML player. Same mesh used by the shared React player and thumbnail.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const W=1/Math.SQRT2,H=1,K=Math.SQRT2-1,M=.09;
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{let l=Math.hypot(...a);return l>1e-12?a.map(x=>x/l):[0,1,0]};
function rotate(p,o,d,a){let v=sub(p,o),q=cross(d,v),c=Math.cos(a),s=Math.sin(a),k=dot(d,v)*(1-c);return v.map((x,i)=>o[i]+x*c+q[i]*s+d[i]*k)}
function clip(poly,f,sign){let out=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],fa=f(a)*sign,fb=f(b)*sign;if(fa>=-1e-8)out.push(a);if((fa>1e-8&&fb< -1e-8)||(fa< -1e-8&&fb>1e-8)){let t=fa/(fa-fb);out.push(a.map((x,j)=>x+(b[j]-x)*t))}}return out}
const foldDefs=[{side:-1,k:1},{side:1,k:1},{side:-1,k:K},{side:1,k:K}];
function axis(side,k){return unit([side*k,0,1])}
function transform(v,f,stage,u){let p=v.slice();const a=i=>stage>i?1:stage===i?u:0;for(let i=0;i<4;i++){if(f.ops.includes(i)){let {side,k}=foldDefs[i];p=rotate(p,[0,0,-H],axis(side,k),side*Math.PI*a(i))}}if(f.wing)p=rotate(p,[0,0,-H],axis(f.side,M),-f.side*Math.PI/2*a(f.side===-1?5:6));p=rotate(p,[0,0,0],[0,0,1],f.side*Math.PI/2*a(4));return p}
const initial=[{side:-1,ops:[],vertices:[[-W,0,-H],[-W,0,H],[0,0,H],[0,0,-H]]},{side:1,ops:[],vertices:[[0,0,-H],[0,0,H],[W,0,H],[W,0,-H]]}];let parts=initial;const creases=[{stage:0,a:[0,0,-H],b:[0,0,H]}];
function split(f,fn,tag,stage){let vals=f.vertices.map(fn);if(Math.max(...vals)<=1e-8)return [f];if(Math.min(...vals)>=-1e-8)return [tag(f)];let a=clip(f.vertices,fn,1),b=clip(f.vertices,fn,-1);const hits=a.filter(v=>Math.abs(fn(v))<1e-7);if(hits.length>=2){let pair=[hits[0],hits[1]],dist=0;for(const x of hits)for(const y of hits){const d=Math.hypot(...sub(x,y));if(d>dist){dist=d;pair=[x,y]}}if(dist>1e-7)creases.push({stage,a:pair[0],b:pair[1]})}return [tag({...f,vertices:a}),{...f,vertices:b}].filter(p=>p.vertices.length>=3)}
for(let i=0;i<4;i++){let {side,k}=foldDefs[i];parts=parts.flatMap(f=>f.side!==side?[f]:split(f,v=>{let p=transform(v,f,i,0);return side*p[0]-k*(p[2]+H)},f=>({...f,ops:[...f.ops,i]}),i+2))}
parts=parts.flatMap(f=>split(f,v=>{let p=transform(v,f,4,0);return f.side*p[0]-M*(p[2]+H)},f=>({...f,wing:true}),f.side===-1?7:8));
function geometry(stage,u){if(stage<2)return initial.map(f=>({v:f.vertices.map(p=>f.side===1?rotate(p,[0,0,0],[0,0,1],Math.PI*(stage===0?u:1-u)).map((x,i)=>x+(i===1?.002:0)):p),f}));stage-=2;return parts.map(f=>{let a=stage>4?1:stage===4?u:0;let depth=.002*(f.ops.filter(i=>i<stage||(i===stage&&u>.99)).length);return {f,v:f.vertices.map(v=>{let p=transform(v,f,stage,u);return [p[0]-f.side*Math.sin(a*Math.PI/2)*depth+f.side*.001*a,p[1]+Math.cos(a*Math.PI/2)*depth,p[2]]})}})}
const creaseStrength=(c,stage,u)=>stage>c.stage?1:stage===c.stage?clamp((u-.70)/.30,0,1):0;
const creaseUV=v=>[(v[0]+W)/(2*W),(v[2]+H)/(2*H)];
const creaseSegments=(stage,u)=>creases.map(c=>({a:creaseUV(c.a),b:creaseUV(c.b),strength:creaseStrength(c,stage,u)})).filter(c=>c.strength>0);

const steps=9;
const labels=[["가운데 접기","Fold in half"],["펼치기","Unfold"],["왼쪽 모서리","Left corner"],["오른쪽 모서리","Right corner"],["왼쪽을 한 번 더 접기","Narrow left"],["오른쪽을 한 번 더 접기","Narrow right"],["몸체 접기","Fold body"],["왼쪽 날개","Left wing"],["오른쪽 날개","Right wing"]];
function scene(stage,u,{az=.68,el=.94}={}){
const r=[Math.cos(az),0,-Math.sin(az)],eye=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],up=cross(eye,r),fs=geometry(stage,u),all=fs.flatMap(f=>f.v),raw=all.map(v=>[dot(v,r),dot(v,up)]),lo=[0,1].map(i=>Math.min(...raw.map(v=>v[i]))),hi=[0,1].map(i=>Math.max(...raw.map(v=>v[i]))),scale=112,pr=v=>[240+(dot(v,r)-(lo[0]+hi[0])/2)*scale,155-(dot(v,up)-(lo[1]+hi[1])/2)*scale],xy=v=>v.map(x=>+x.toFixed(3)).join(",");
let body="";for(const {v,f} of [...fs].sort((a,b)=>a.v.reduce((s,p)=>s+dot(p,eye),0)/a.v.length-b.v.reduce((s,p)=>s+dot(p,eye),0)/b.v.length)){let n=unit(cross(sub(v[1],v[0]),sub(v[2],v[0]))),front=dot(n,eye)>=0,ps=v.map(pr),points=ps.map(xy).join(" "),id="p"+body.length;body+='<defs><clipPath id="'+id+'"><polygon points="'+points+'"/></clipPath></defs><polygon points="'+points+'" fill="'+(front?"#548CB3":"#F5E6CD")+'"/>';
{let uvs=f.vertices.map(creaseUV),a=uvs[0],b=uvs[1],c=uvs[2],A=ps[0],B=ps[1],C=ps[2],dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1],det=dx*ey-dy*ex;if(Math.abs(det)>1e-9){let m=[((B[0]-A[0])*ey-(C[0]-A[0])*dy)/det,((B[1]-A[1])*ey-(C[1]-A[1])*dy)/det,(dx*(C[0]-A[0])-ex*(B[0]-A[0]))/det,(dx*(C[1]-A[1])-ex*(B[1]-A[1]))/det];m.push(A[0]-m[0]*a[0]-m[2]*a[1],A[1]-m[1]*a[0]-m[3]*a[1]);let art="";for(const q of creaseSegments(stage,u))art+='<path d="M'+xy(q.a)+'L'+xy(q.b)+'" stroke="#243944" stroke-opacity="'+q.strength*.56+'" stroke-width=".005" fill="none"/>';body+='<g clip-path="url(#'+id+')"><g transform="matrix('+m.join(" ")+')">'+art+'</g></g>'}}
body+='<polygon points="'+points+'" fill="#18353c" opacity="'+(.05+.16*(1-Math.abs(dot(n,eye))))+'" stroke="#30464a" stroke-width=".9" stroke-opacity=".42"/>'}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 310"><rect width="480" height="310" fill="#e4eceb"/>'+body+'</svg>'}

return {steps,labels,scene};
})();
const {layers,stages,moonDisc}=(()=>{
// Moonlit Forest: original paper relief, dimensions in mm. Shared cut paths for model, thumbnails and print.
const project={id:"moonlit-forest",ko:"달빛 숲 — 입체 종이 조형",en:"Moonlit Forest — paper relief",width:160,height:160,depth:42,layerZ:[0,10,20,30,40],border:9,spacer:10,materialsKo:"160×160mm 색지 5장(200–300g/㎡), 지름 32mm 달 색지 1개, 10mm 두께 간격재 16개, 풀, 자, 절단 도구 및 매트",materialsEn:"Five 160×160 mm cardstock sheets (200–300 gsm), one 32 mm paper moon, sixteen 10 mm thick spacers, glue, ruler, cutting tool and mat",steps:28};
const pts=(a)=>a.map(p=>p.join(",")).join(" ");
const polygon=(a)=>"M"+a.map(p=>p.join(" ")).join("L")+"Z";
const rectangle=(x,y,w,h)=>polygon([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
const root=rectangle(0,0,160,160),window=rectangle(9,9,142,142);
// Connected silhouette cutouts: top opening above a continuous ground profile. Trees grow out of ground.
function forest(trees,ground){const left=9,right=151,top=9;let line=[[left,top],[right,top],[right,ground[right]||ground.base]];let cursor=right;for(const t of [...trees].sort((a,b)=>b.x-a.x)){const{x,y,w}=t;const base=ground.base;const h=w*.65;const rightEdge=x+w; if(rightEdge>=cursor||x-w<=left)throw Error("overlapping tree");line.push([rightEdge,base],[x+w, y+h*2.9],[x+w*.61,y+h*2.9],[x+w*.78,y+h*1.9],[x+w*.36,y+h*1.9],[x+w*.49,y+h*.95],[x+w*.17,y+h*.95],[x,y],[x-w*.17,y+h*.95],[x-w*.49,y+h*.95],[x-w*.36,y+h*1.9],[x-w*.78,y+h*1.9],[x-w*.61,y+h*2.9],[x-w,y+h*2.9],[x-w,base]);cursor=x-w}line.push([left,ground[left]||ground.base]);return polygon(line)}
// Each frame is one connected sheet. Closed windows are removed; no floating islands.
const arch="M9 151V72Q9 9 80 9Q151 9 151 72V151Z";
const hills="M9 9H151V110Q128 92 109 108T68 116T9 99Z";
const ridge="M9 9H151V133L137 120 127 125 111 109 92 127 75 115 53 132 35 119 9 137Z";
const moon="M106 32a16 16 0 1 0 0 32a16 16 0 1 0 0-32Z";
const layers=[
{id:"sky",ko:"밤하늘",en:"Night sky",color:"#293e50",hole:"",path:root},
{id:"moon",ko:"달과 능선",en:"Moon and ridge",color:"#617d87",hole:moon,path:root+" "+moon},
{id:"hills",ko:"겹쳐진 산 능선",en:"Layered hills",color:"#7c9c9c",hole:hills,path:root+" "+hills},
{id:"trees",ko:"중간 숲",en:"Middle forest",color:"#456c6c",hole:forest([{x:32,y:60,w:17},{x:77,y:81,w:15},{x:128,y:49,w:19}],{base:145}),path:""},
{id:"front",ko:"앞쪽 숲",en:"Foreground forest",color:"#234b46",hole:forest([{x:23,y:28,w:12},{x:60,y:91,w:15},{x:137,y:25,w:12}],{base:151}),path:""}
];
for(const l of layers)if(!l.path)l.path=root+" "+l.hole;
// Moon is a white disc fixed to the solid rear sheet, visible through the second layer's opening.
const moonDisc={x:106,y:48,r:16,fill:"#f3dfaa"};
const paperPath=(l)=>l.path;
const assembly=[{ko:"뒷판 준비",en:"Prepare backing",type:"base"},{ko:"달 붙이기",en:"Attach moon",type:"moon"},{ko:"첫 번째 간격재 붙이기",en:"Attach first spacers",type:"spacer",index:1},{ko:"달과 능선 층 올리기",en:"Place moon layer",type:"layer",index:1},{ko:"두 번째 간격재 붙이기",en:"Attach second spacers",type:"spacer",index:2},{ko:"산 능선 층 올리기",en:"Place hills",type:"layer",index:2},{ko:"세 번째 간격재 붙이기",en:"Attach third spacers",type:"spacer",index:3},{ko:"중간 숲 올리기",en:"Place middle forest",type:"layer",index:3},{ko:"네 번째 간격재 붙이기",en:"Attach fourth spacers",type:"spacer",index:4},{ko:"앞쪽 숲 올리기",en:"Place foreground",type:"layer",index:4},{ko:"완성품 확인",en:"Inspect the finished piece",type:"finish"}];
const stages=[...layers.slice(1).map((l,i)=>({ko:l.ko+" 오리기",en:"Cut "+l.en,type:"cut",index:i+1})),{ko:"달 모양 오리기",en:"Cut moon disc",type:"cutMoon"},...assembly.flatMap(st=>st.type==="spacer"?[0,1,2,3].map(edge=>({...st,edge,ko:st.ko+" · "+["위","오른쪽","아래","왼쪽"][edge],en:st.en+" · "+["top","right","bottom","left"][edge]})):[st])];
function sheetSVG(l,{print=false}={}){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" '+(print?'width="160mm" height="160mm"':'')+'><path d="'+l.path+'" fill="'+(print?'#fff':l.color)+'" fill-rule="evenodd" stroke="'+(print?'#000':'none')+'" stroke-width=".25"/></svg>'}
function printTemplate(){const list=layers.map((l,i)=>'<section><h1>'+String(i+1).padStart(2,"0")+' / '+l.ko+'</h1>'+sheetSVG(l,{print:true})+'<p>160 × 160 mm · 100% 크기로 인쇄 · 바깥선 및 안쪽 닫힌 윤곽을 자르세요.</p><svg xmlns="http://www.w3.org/2000/svg" width="50mm" height="5mm" viewBox="0 0 50 5"><path d="M0 0H50V5H0Z" fill="none" stroke="#000" stroke-width=".2"/></svg><p>위 길이가 50mm인지 확인.</p></section>').join("");return '<!doctype html><html lang="ko"><meta charset="utf-8"><title>달빛 숲 인쇄 도안</title><style>@page{size:A4;margin:14mm}body{font:13px system-ui;margin:0}section{break-after:page;page-break-after:always}section:last-child{break-after:auto}h1{font-size:17px}svg{display:block}p{margin:7px 0}</style>'+list+'</html>'}
function finishedSVG(){let bg='<defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#e8e6de"/><stop offset="1" stop-color="#d4d7ce"/></linearGradient><filter id="shade" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="2.3" dy="3.1" stdDeviation="1.8" flood-color="#102a30" flood-opacity=".32"/></filter></defs><rect width="640" height="480" fill="url(#wall)"/><ellipse cx="322" cy="417" rx="176" ry="21" fill="#263e37" opacity=".11"/>';let model='<g transform="translate(119 28) scale(2.4)"><path d="M0 0L160 0L178 18L178 178L18 178L0 160Z" fill="#bab19d"/><path d="M0 0H160L178 18H18Z" fill="#e9dfcb"/><path d="M160 0L178 18V178L160 160Z" fill="#a39984"/><rect x="0" y="0" width="160" height="160" fill="#203a44"/>';
for(let i=0;i<layers.length;i++){let l=layers[i],o=(4-i)*2.3;model+='<g transform="translate('+o+' '+o+')" filter="url(#shade)"><path d="'+l.path+'" fill="'+l.color+'" fill-rule="evenodd"/>'+(i===0?'<circle cx="'+moonDisc.x+'" cy="'+moonDisc.y+'" r="'+moonDisc.r+'" fill="'+moonDisc.fill+'"/>':'')+'</g>'}return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><title>Moonlit Forest, generated from paper relief cut paths</title>'+bg+model+'<path d="M0 0H160V160H0Z M9 9V151H151V9Z" fill="#d9d0ba" fill-rule="evenodd"/></g></svg>'}

return {layers,stages,moonDisc};
})();
const moon=(()=>{
function scene(i,u,{az=.2,el=.12}={}){
const rect=(x,y,w,h)=>"M"+x+" "+y+"H"+(x+w)+"V"+(y+h)+"H"+x+"Z",edges=[[0,0,160,9],[151,9,9,142],[0,151,160,9],[0,9,9,142]];
function projected(z,x=0,y=0){return "matrix("+Math.cos(az)+" "+(Math.sin(el)*Math.sin(az))+" 0 "+Math.cos(el)+" "+(155+x-z*Math.sin(az))+" "+(45+y+z*Math.sin(el))+")"}
const paper=(d,fill,z,x=0,y=0,op=1)=>'<g transform="'+projected(z,x,y)+'" opacity="'+op+'"><path d="'+d+'" fill="#172f36" fill-rule="evenodd" transform="translate(0 1)" opacity=".25"/><path d="'+d+'" fill="'+fill+'" fill-rule="evenodd" stroke="#244c3e" stroke-opacity=".2" stroke-width=".25"/></g>';
function disc(z,x=0,y=0){return '<g transform="'+projected(z,x,y)+'"><circle cx="'+moonDisc.x+'" cy="'+moonDisc.y+'" r="'+moonDisc.r+'" fill="'+moonDisc.fill+'"/></g>'}
function spacer(edge,z,offset=0){let [x,y,w,h]=edges[edge],body="";for(let k=0;k<=10;k+=2)body+=paper(rect(x,y,w,h),"#b6ad98",z-10+k+offset);return body}
const st=stages[i];let body="";
if(i<5){let l=st.type==="cut"?layers[st.index]:null;if(l){let q=Math.max(0,(u-.6)/.4);body+=paper(l.path,l.color,0);if(q<1)body+=paper(l.hole,l.color,0,65*q,-28*q,1-q);body+='<g transform="'+projected(0)+'"><path d="'+l.hole+'" fill="none" stroke="#f3e0af" stroke-width=".65" pathLength="1" stroke-dasharray="'+Math.min(1,u/.60)+' 1" opacity="'+(u<.75?1:0)+'"/></g>'}else{let q=Math.max(0,(u-.6)/.4);body+=paper(rect(64,9,80,80)+" M106 32a16 16 0 1 0 0 32a16 16 0 1 0 0-32Z",moonDisc.fill,0);body+=disc(0,45*q,-20*q);body+='<g transform="'+projected(0)+'"><circle cx="106" cy="48" r="16" fill="none" stroke="#997b4e" pathLength="1" stroke-dasharray="'+Math.min(1,u/.6)+' 1" opacity="'+(u<.75?1:0)+'"/></g>'}}
else{let base=false,moon=false,added=new Set(),spacers=[];for(let j=5;j<i;j++){let s=stages[j];if(s.type==="base")base=true;if(s.type==="moon")moon=true;if(s.type==="layer")added.add(s.index);if(s.type==="spacer")spacers.push(s)}if(base||st.type==="base")body+=paper(layers[0].path,layers[0].color,0,0,st.type==="base"?-28*(1-u):0);if(moon||st.type==="moon")body+=disc(0,st.type==="moon"?40*(1-u):0,st.type==="moon"?-42*(1-u):0);for(let l=1;l<5;l++){let z=l*10;for(const s of spacers.filter(s=>s.index===l))body+=spacer(s.edge,z);if(st.type==="spacer"&&st.index===l)body+=spacer(st.edge,z,55*(1-u));if(added.has(l)||st.type==="layer"&&st.index===l)body+=paper(layers[l].path,layers[l].color,z+(st.type==="layer"&&st.index===l?75*(1-u):0));}}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 270"><ellipse cx="235" cy="238" rx="105" ry="9" fill="#263e37" opacity=".09"/>'+body+'</svg>'}


return {scene,stages};
})();
const {models,thumbnail}=(()=>{
const basicModel=d=>({steps:d.ops.length,camera:d.view,scene:(i,u,o)=>basic.scene(d,i,u,o),labels:d.ops.map(x=>[x.ko,x.en])});
const models={
"paper-retention-test":createRecipeModel(retentionData.retentionRecipe,retentionData.retentionProfiles,retentionData.retentionVisual),
"paper-insert-test":createRecipeModel(assemblyData.assemblyRecipe,assemblyData.assemblyProfiles,assemblyData.assemblyVisual),
"waterbomb-pocket-test":createRecipeModel(pocketData.pocketRecipe,pocketData.pocketProfiles,pocketData.pocketVisual),
...Object.fromEntries(reverseData.reverseRecipes.map(r=>[r.id,createRecipeModel(r,reverseData.reverseProfiles(r),reverseData.reverseVisual(r))])),
"linked-pleat-test":createRecipeModel(linkedPleatRecipe,linkedProfiles),
...Object.fromEntries(basic.designs.map(d=>[d.id,basicModel(d)])),
...Object.fromEntries(flatRecipes.map(r=>[r.id,createRecipeModel(r)])),
"wave-screen":{steps:wave.design.steps,camera:{az:.58,el:.42},scene:wave.scene,labels:wave.stepNames.map((s,i)=>[s,i===7?"Open the pleats":"Pleat "+(i+1)])},
"parallel-dart":{steps:dart.design.steps,camera:dart.stepCameras[8],stepCameras:dart.stepCameras,presentation:dart.presentation,scene:dart.scene,labels:dart.labels,audit:dart.physicsAudit,contactAudit:dart.contactAudit,layerAudit:dart.layerAudit,thicknessEstimate:dart.thicknessEstimate},
"plane":{steps:plane.steps,camera:{az:.68,el:.94},scene:plane.scene,labels:plane.labels},
"moonlit-forest":{steps:moon.stages.length,camera:{az:.2,el:.12},scene:moon.scene,labels:moon.stages.map(s=>[s.ko,s.en])}
};
const thumbnail=id=>{const m=models[id];return m?m.scene(m.steps-1,1,m.camera):null};

return {models,thumbnail};
})();
const authoring=(()=>{
const {compileRecipe,auditRecipe,sub,dot}=rigid;const {auditContacts}=contacts;const {auditLayers}=layersEngine;
// Editor draft -> ordinary engine recipe. No evaluation of imported code.
// Coordinates are millimetres in the fixed XZ work plane, +Y is toward the viewer.
// This first editor intentionally permits flat folds and one terminal angled fold.
const E=1e-8,S=100,MAX_STEPS=16,MAX_FACES=48;
const newDraft=()=>({schema:1,id:"local-paper",ko:"나의 종이접기",en:"My paper fold",width:150,height:150,front:"#659985",back:"#F5E6CD",thickness:.1,steps:[{ko:"오른쪽을 왼쪽으로 접기",en:"Fold right to left",a:[0,-75],b:[0,75],side:-1,angle:180}]});
const newFold=()=>({ko:"종이 접기",en:"Fold paper",a:[0,-50],b:[0,50],side:-1,angle:180});
const numeric=(v,name,min,max)=>{if((typeof v!=="number"&&typeof v!=="string")||String(v).trim()===""||!Number.isFinite(Number(v))||Number(v)<min||Number(v)>max)throw Error("Invalid "+name+" ("+min+"–"+max+")");return Number(v)};
const label=(v,name,max=100)=>{if(typeof v!=="string"||!v.trim()||v.length>max)throw Error("Invalid "+name);return v.trim()};
const color=v=>{if(typeof v!=="string"||!/^#[0-9a-f]{6}$/i.test(v))throw Error("Invalid paper color");return v};
function normalizeDraft(d){
 if(!d||d.schema!==1||!Array.isArray(d.steps)||!d.steps.length||d.steps.length>MAX_STEPS)throw Error("Expected schema 1 and 1–16 steps");
 const width=numeric(d.width,"width",20,1000),height=numeric(d.height,"height",20,1000),thickness=numeric(d.thickness,"thickness",.01,2);
 const id=label(d.id,"ID",60);if(!/^[a-z0-9-]+$/.test(id))throw Error("ID must be lowercase letters, digits or hyphens");
 const point=(p,k)=>{if(!Array.isArray(p)||p.length!==2)throw Error("Invalid crease point "+k);return p.map((v,i)=>numeric(v,"crease coordinate",-2000,2000))};
 return {schema:1,id,ko:label(d.ko,"Korean title"),en:label(d.en,"English title"),width,height,thickness,front:color(d.front),back:color(d.back),steps:d.steps.map((s,k)=>{
 if(!s||typeof s!=="object")throw Error("Invalid step "+(k+1));const a=point(s.a,"A"),b=point(s.b,"B"),side=numeric(s.side,"side",-1,1),angle=numeric(s.angle,"angle",-180,180);
 if(Math.hypot(a[0]-b[0],a[1]-b[1])<.01||![-1,1].includes(side)||Math.abs(angle)<.01)throw Error("Invalid crease/direction at step "+(k+1));
 if(k<d.steps.length-1&&Math.abs(Math.abs(angle)-180)>E)throw Error("Only the final step may be non-flat");
 return {ko:label(s.ko,"step Korean label"),en:label(s.en,"step English label"),a,b,side,angle}
 })};
}
function importDraft(text){if(typeof text!=="string"||text.length>64000)throw Error("Draft JSON too large");return normalizeDraft(JSON.parse(text))}
function buildDraft(d){
 const draft=normalizeDraft(d),w=draft.width/S/2,h=draft.height/S/2,base={id:draft.id,sheets:[{material:{front:draft.front,back:draft.back,widthMm:draft.width,heightMm:draft.height,thicknessMm:draft.thickness,thicknessAssumed:true},regions:[{tags:{},vertices:[[-w,0,-h],[-w,0,h],[w,0,h],[w,0,-h]]}]}],steps:[]};
 let compiled;
 for(let k=0;k<draft.steps.length;k++){
 const s=draft.steps[k],a=[s.a[0]/S,0,s.a[1]/S],b=[s.b[0]/S,0,s.b[1]/S],v=sub(b,a),normal=[-s.side*v[2],0,s.side*v[0]],angle=-s.side*s.angle;
 const before=compiled?compiled.sample(k-1,1):base.sheets[0].regions.map(r=>({v:r.vertices}));
 const distances=before.flatMap(f=>f.v.map(p=>dot(normal,sub(p,a))));
 if(!distances.some(x=>x>E)||!distances.some(x=>x< -E))throw Error("Crease must divide the current paper at step "+(k+1));
 base.steps.push({kind:"crease-fold",ko:s.ko,en:s.en,actions:[{select:{},axis:[a,b],degrees:angle,plane:{normal,offset:dot(normal,a)},stack:s.angle>0?"top":"bottom",reverseOrder:true}]});
 compiled=compileRecipe({...base,steps:[...base.steps]});
 if(compiled.records.at(-1).after.length>MAX_FACES)throw Error("Too many paper faces at step "+(k+1));
 }
 const recipe={...base,steps:[...base.steps]},geometry=auditRecipe(compiled),contact=auditContacts(compiled,{samplesPerHalfTurn:36}),layers=auditLayers(compiled);
 const report={passed:geometry.passed&&contact.passed&&layers.passed,geometry,contact,layers,limits:"Sampled rigid sheet checks; physical usability is not certified."};
 return {draft,recipe,report};
}

return {newDraft,newFold,normalizeDraft,importDraft,buildDraft};
})();
const templateAuthoring=(()=>{
const {linkedPleatRecipe,linkedProfiles}=linkedData;const {makeReverseRecipe,reverseProfiles,reverseVisual}=reverseData;const {makePocketRecipe,pocketProfiles,pocketVisual}=pocketData;const {makeAssemblyRecipe,assemblyFrame,assemblyProfiles,assemblyVisual}=assemblyData;const {makeRetentionRecipe,retentionProbe,retentionProfiles,retentionVisual}=retentionData;const {compileRecipe,auditRecipe}=rigid;const {auditContacts}=contacts;const {auditLayers}=layersEngine;const {auditInsertion}=assemblyEngine;const {auditRetention}=retentionEngine;
// Parameterized mechanism templates. These are complete compatible starting layouts,
// not arbitrary appendable folds. Rebuild the recipe from validated inputs only.
const templateSpecs=[
 {id:"pleat",ko:"연동 주름",en:"Linked pleat",params:[],unitsMm:60},
 {id:"inside",ko:"안쪽 역접기",en:"Inside reverse fold",params:[["slope","접기선 기울기","Crease slope",.25,1.4,.05,1]],unitsMm:50},
 {id:"outside",ko:"바깥쪽 역접기",en:"Outside reverse fold",params:[["slope","접기선 기울기","Crease slope",.25,1.4,.05,1]],unitsMm:50},
 {id:"pocket",ko:"포켓 열기·닫기",en:"Pocket opening and collapse",params:[["size","종이 반폭 (cm)","Half width (cm)",5,15,.5,10],["opening","닫힘 비율","Closure fraction",.2,.85,.05,.55]],unitsMm:100},
 {id:"insert",ko:"종이 끼우기",en:"Paper insertion",params:[["angle","받침 접기 각도","Channel angle",60,80,1,75],["travel","삽입 이동 거리 (mm)","Insertion travel (mm)",65,100,1,70]],unitsMm:50},
 {id:"retention",ko:"방향 제한형 이탈 방지",en:"Directional retention",params:[["angle","받침 접기 각도","Channel angle",60,80,1,75],["flap","차단 날개 길이 (mm)","Gate length (mm)",.5,40,.5,25]],unitsMm:50}
];
const copy=v=>JSON.parse(JSON.stringify(v));
function templateDraft(id="pleat"){const s=templateSpecs.find(s=>s.id===id);if(!s)throw Error("Unknown template");return {schema:2,template:id,id:"local-"+id,ko:s.ko,en:s.en,front:"#659985",back:"#F5E6CD",secondFront:"#548CB3",thickness:.1,params:Object.fromEntries(s.params.map(p=>[p[0],p[6]]))}}
function normalizeTemplate(d){const s=templateSpecs.find(s=>s.id===d?.template);if(d?.schema!==2||!s||typeof d.id!=="string"||!/^[a-z0-9-]{1,60}$/.test(d.id))throw Error("Invalid template ID");const out=templateDraft(s.id);out.id=d.id;for(const k of ["ko","en"]){if(typeof d[k]!=="string"||!d[k].trim()||d[k].length>100)throw Error("Invalid title");out[k]=d[k].trim()}for(const k of ["front","back","secondFront"]){if(typeof d[k]!=="string"||!/^#[0-9a-f]{6}$/i.test(d[k]))throw Error("Invalid color");out[k]=d[k]}const num=(v,lo,hi)=>{if(!["number","string"].includes(typeof v)||!String(v).trim()||!Number.isFinite(Number(v))||Number(v)<lo||Number(v)>hi)throw Error("Parameter outside range "+lo+"–"+hi);return Number(v)};out.thickness=num(d.thickness,.01,2);for(const [k,,,lo,hi] of s.params)out.params[k]=num(d.params?.[k],lo,hi);return out}
function importTemplate(s){if(typeof s!=="string"||s.length>64000)throw Error("Invalid draft size");return normalizeTemplate(JSON.parse(s))}
function buildTemplate(d){
 const draft=normalizeTemplate(d),p=draft.params;let recipe,profiles,visual={},extra=[];
 switch(draft.template){
 case "pleat":recipe=copy(linkedPleatRecipe);profiles=linkedProfiles;break;
 case "inside":case "outside":recipe=makeReverseRecipe(p.slope*(draft.template==="inside"?1:-1));profiles=reverseProfiles(recipe);visual=reverseVisual(recipe);break;
 case "pocket":recipe=makePocketRecipe(p.size/10,p.opening);profiles=pocketProfiles;visual=pocketVisual;break;
 case "insert":recipe=makeAssemblyRecipe({angle:p.angle,travel:p.travel/50});profiles=assemblyProfiles;visual=assemblyVisual;break;
 case "retention":recipe=makeRetentionRecipe({angle:p.angle,flapLength:p.flap/50});profiles=retentionProfiles;visual=retentionVisual;break;
 }
 recipe.id=draft.id;const unitsMm=templateSpecs.find(s=>s.id===draft.template).unitsMm;recipe.unitsMm=unitsMm;
 recipe.sheets.forEach((s,i)=>{s.material={...s.material,front:i===0?draft.front:draft.secondFront,back:draft.back,thicknessMm:draft.thickness,thicknessAssumed:true}});
 const c=compileRecipe(recipe),geometry=auditRecipe(c),contact=auditContacts(c),layers=auditLayers(c);
 if(draft.template==="insert")extra.push({kind:"insertion",...auditInsertion(c,2,assemblyFrame)});
 if(draft.template==="retention"){const q=copy(recipe);for(const r of q.sheets[0].regions)if(!r.tags.gate)r.tags.gate=false;extra.push({kind:"insertion",...auditInsertion(compileRecipe(q),2,{...assemblyFrame,left:{part:"receiver",side:-1,gate:false}})});for(const [i,k] of [2,3,4].entries())extra.push({kind:"retention",...auditRetention(c,k,{...retentionProbe,expectedBlocked:i===1})})}
 return {draft,recipe,profiles,visual,report:{geometry,contact,layers,extra,passed:geometry.passed&&contact.passed&&layers.passed&&extra.every(q=>q.passed)}}
}
// Snap to actual corners, edge midpoints and projected edge points; nearest wins.
// Pixel tolerance is converted to world millimetres by the calling SVG.
function snapCreasePoint(point,faces,tolerance){
 if(!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite)||!Number.isFinite(tolerance)||tolerance<0)throw Error("Invalid snap input");
 let best={point:[...point],distance:Infinity,kind:"free"};
 const test=(p,kind)=>{const d=Math.hypot(p[0]-point[0],p[1]-point[1]);if(d<=tolerance&&d<best.distance-1e-9)best={point:[...p],distance:d,kind}};
 for(const poly of faces)for(const v of poly)test(v,"corner");
 for(const poly of faces)for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];test(a.map((v,j)=>(v+b[j])/2),"midpoint")}
 // Prefer landmarks within tolerance to nearby arbitrary edge projections.
 if(best.kind!=="free")return best;
 for(const poly of faces)for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],d=b.map((v,j)=>v-a[j]),l=d[0]*d[0]+d[1]*d[1];if(l<1e-9)continue;const t=Math.max(0,Math.min(1,((point[0]-a[0])*d[0]+(point[1]-a[1])*d[1])/l));test(a.map((v,j)=>v+t*d[j]),"edge")}
 return best;
}

return {templateSpecs,templateDraft,normalizeTemplate,importTemplate,buildTemplate,snapCreasePoint};
})();
const batchAuthoring=(()=>{
const {normalizeDraft,buildDraft,newDraft}=authoring;const {normalizeTemplate,buildTemplate,templateDraft,templateSpecs}=templateAuthoring;
// Batch production candidates; never publishes or certifies physical works.
const MAX=24,copy=v=>JSON.parse(JSON.stringify(v)),round=x=>Math.round(x*1e7)/1e7;
function normalizeCandidate(d){return d?.schema===1?normalizeDraft(d):normalizeTemplate(d)}
// Flat fold line is canonicalized by its unit normal and offset, independent
// of the endpoints' placement along the same line and of uniform paper scale.
// Template families are grouped even if their adjustable dimensions differ.
function candidateSignature(d){
 d=normalizeCandidate(d);
 if(d.schema===2)return "template:"+d.template;
 const scale=Math.max(d.width,d.height);
 const folds=d.steps.map(s=>{const dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],l=Math.hypot(dx,dz),n=[-s.side*dz/l,s.side*dx/l];return [round(n[0]),round(n[1]),round((n[0]*s.a[0]+n[1]*s.a[1])/scale),round(s.angle)]});
 return "flat:"+JSON.stringify([round(d.width/scale),round(d.height/scale),folds]);
}
function exampleBatch(){return [newDraft(),...templateSpecs.map(s=>templateDraft(s.id))]}
function parseBatch(text){
 if(typeof text!=="string"||text.length>512000)throw Error("Batch JSON exceeds 512000 characters");
 const value=JSON.parse(text),items=Array.isArray(value)?value:value?.drafts;
 if(!Array.isArray(items)||!items.length||items.length>MAX)throw Error("Batch must contain 1–24 drafts");
 return items;
}
function batchCandidate(raw){
 const d=normalizeCandidate(raw),r=d.schema===1?buildDraft(d):buildTemplate(d),q=r.report;
 const report={geometry:q.geometry.passed,contact:q.contact.passed,layers:q.layers.passed,extra:(q.extra||[]).map(x=>({kind:x.kind,passed:x.passed})),crossings:q.contact.crossings,unresolved:q.layers.unresolved,passed:q.passed};
 if(!q.passed)return {id:d.id,ko:d.ko,en:d.en,status:"failed",report};
 const m=createRecipeModel(r.recipe,r.profiles,r.visual),svg=m.scene(m.steps-1,1,m.camera);
 if(!svg.startsWith("<svg")||/NaN|Infinity|undefined/.test(svg))throw Error("Invalid thumbnail");
 return {id:d.id,ko:d.ko,en:d.en,status:"passed",signature:candidateSignature(d),report,content:{schema:1,recipe:r.recipe,profiles:m.presentation,visual:r.visual||{},metadata:{ko:d.ko,en:d.en,physical:"not-tested",status:"candidate"},thumbnail:svg}};
}
// Evaluate independently so one malformed item never aborts remaining items.
// Keep variants as candidates, but only one representative per signature.
// Checkpoint data contains input and completed rows. Restore replays input, not
// untrusted rendered HTML. An optional trusted local signature index is explicit.
function createBatchQueue(items,known=[]){
 if(!Array.isArray(items)||!items.length||items.length>MAX)throw Error("Batch must contain 1–24 drafts");
 if(!Array.isArray(known)||known.length>10000||known.some(v=>typeof v?.id!=="string"||!(/^[a-z0-9-]{1,60}$/).test(v.id)||typeof v.signature!=="string"||v.signature.length>4096))throw Error("Invalid candidate index");
 return {items:copy(items),known:copy(known),rows:[],cursor:0,ids:new Set(known.map(v=>v.id)),groups:new Map(known.map(v=>[v.signature,v.id]))}
}
function diagnoseRow(row){
 if(row.status==="error"){const e=row.error||"";return /Duplicate/.test(e)?["duplicate-id"]: /Crease must divide/.test(e)?["crease-outside"]: /Only the final/.test(e)?["nonflat-prefix"]: /color/i.test(e)?["invalid-color"]:["invalid-input"]}
 if(row.status!=="failed")return [];
 const r=row.report;return [...(!r.geometry?["geometry"]:[]),...(!r.contact?["crossing"]:[]),...(!r.layers?["layer-order"]:[]),...r.extra.filter(v=>!v.passed).map(v=>v.kind==="retention"?"retention":"insertion")].filter((v,i,a)=>a.indexOf(v)===i)
}
function advanceBatch(q){
 if(q.cursor>=q.items.length)return false;
 const i=q.cursor,raw=q.items[i];let row;
 try{
  const d=normalizeCandidate(raw);
  if(q.ids.has(d.id))throw Error("Duplicate candidate ID");
  q.ids.add(d.id);row=batchCandidate(d);
  if(row.status==="passed"){const prev=q.groups.get(row.signature);if(prev){row.status="variant";row.variantOf=prev}else q.groups.set(row.signature,row.id)}
 }catch(e){row={id:typeof raw?.id==="string"?raw.id.slice(0,60):"item-"+(i+1),ko:typeof raw?.ko==="string"?raw.ko.slice(0,100):"",status:"error",error:String(e.message)}}
 q.rows.push({...row,index:i,diagnostics:diagnoseRow(row)});q.cursor++;return true
}
function batchSnapshot(q){
 const rows=q.rows.slice(),count=status=>rows.filter(r=>r.status===status).length;
 return {schema:1,rows,summary:{total:q.items.length,representatives:count("passed"),variants:count("variant"),failed:count("failed"),errors:count("error"),published:0,physicalVerified:0},processed:q.cursor,complete:q.cursor===q.items.length}
}
function checkpointBatch(q){return {schema:1,kind:"workshop-batch-checkpoint",items:copy(q.items),known:copy(q.known),processed:q.cursor}}
function restoreBatch(checkpoint){
 if(checkpoint?.schema!==1||checkpoint.kind!=="workshop-batch-checkpoint"||!Number.isInteger(checkpoint.processed))throw Error("Invalid checkpoint");
 const q=createBatchQueue(checkpoint.items,checkpoint.known);
 if(checkpoint.processed<0||checkpoint.processed>q.items.length)throw Error("Invalid checkpoint position");
 while(q.cursor<checkpoint.processed)advanceBatch(q);
 return q
}
function mergeCandidateIndex(known,result){
 const next=new Map(known.map(v=>[v.id,v]));
 for(const r of result.rows)if(r.status==="passed"||r.status==="variant")next.set(r.id,{id:r.id,signature:r.signature});
 if(next.size>10000)throw Error("Candidate index limit exceeded");
 return [...next.values()]
}
function runBatch(items){const q=createBatchQueue(items);while(advanceBatch(q)){}return batchSnapshot(q)}
function exportBatch(result,{includeVariants=false}={}){
 const selected=result.rows.filter(r=>r.status==="passed"||includeVariants&&r.status==="variant");
 return {schema:1,kind:"workshop-candidate-batch",summary:result.summary,candidates:selected.map(r=>({...r.content,signature:r.signature,variantOf:r.variantOf||null})),report:result.rows.map(({content,...row})=>row)};
}

return {normalizeCandidate,candidateSignature,exampleBatch,parseBatch,batchCandidate,runBatch,exportBatch,createBatchQueue,advanceBatch,batchSnapshot,checkpointBatch,restoreBatch,mergeCandidateIndex,diagnoseRow};
})();
const repairAuthoring=(()=>{
const {normalizeCandidate,batchCandidate,diagnoseRow}=batchAuthoring;const {buildDraft}=authoring;const {compileRecipe}=rigid;
// Bounded, opt-in repair proposals. Never mutate source drafts or silently
// change fold direction, topology, identity, materials or step sequence.
const clone=v=>JSON.parse(JSON.stringify(v)),round=x=>Math.round(x*1e6)/1e6;
function evaluate(d){try{const row=batchCandidate(d);return {...row,diagnostics:diagnoseRow(row)}}catch(e){const row={id:d?.id,status:"error",error:String(e.message)};return {...row,diagnostics:diagnoseRow(row)}}}
function options(d,row){
 const out=[],add=(candidate,changes,reason)=>out.push({draft:candidate,changes,reason});
 if(d.schema===2){
  if(d.template==="retention"&&row.diagnostics.includes("retention")){
   // A maximum 5mm increase preserves the intended stop, not an arbitrary redesign.
   for(const delta of [.5,1,2,3,4,5]){const v=round(d.params.flap+delta);if(v>40)continue;const x=clone(d);x.params.flap=v;add(x,[{path:"params.flap",before:d.params.flap,after:v,unit:"mm"}],"retention-clearance")}
  }
  if(d.template==="insert"&&row.diagnostics.includes("insertion")){
   for(const delta of [-1,1,-2,2,-3,3,-5,5]){const v=round(d.params.travel+delta);if(v<65||v>100)continue;const x=clone(d);x.params.travel=v;add(x,[{path:"params.travel",before:d.params.travel,after:v,unit:"mm"}],"insertion-depth")}
  }
 }else if(row.diagnostics.includes("crease-outside")){
  const match=row.error?.match(/at step (\d+)/),k=Number(match?.[1])-1;
  if(!Number.isInteger(k)||k<0||k>=d.steps.length)return out;
  let faces;try{faces=k===0?[[[-d.width/2,-d.height/2],[-d.width/2,d.height/2],[d.width/2,d.height/2],[d.width/2,-d.height/2]]]:compileRecipe(buildDraft({...d,steps:d.steps.slice(0,k)}).recipe).sample(k-1,1).map(f=>f.v.map(p=>[p[0]*100,p[2]*100]))}catch{return out}
  const s=d.steps[k],dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],l=Math.hypot(dx,dz),n=[-dz/l,dx/l],proj=p=>p[0]*n[0]+p[1]*n[1],lo=Math.min(...faces.flat().map(proj)),hi=Math.max(...faces.flat().map(proj)),offset=proj(s.a);
  // Move parallel, at most 2 mm and 2% of the short paper edge; no sign or angle changes.
  const max=Math.min(2,.02*Math.min(d.width,d.height)),margin=Math.min(.5,(hi-lo)/10);
  if(!(hi-lo>1e-6))return out;
  for(const m of [margin,Math.min(1,(hi-lo)/5)]){const target=Math.max(lo+m,Math.min(hi-m,offset)),delta=target-offset;if(Math.abs(delta)>max+1e-9||Math.abs(delta)<1e-8)continue;const x=clone(d),changes=[];for(const key of ["a","b"]){const p=s[key].map((v,i)=>round(v+n[i]*delta));x.steps[k][key]=p;changes.push({path:"steps."+k+"."+key,before:s[key],after:p,unit:"mm"})}add(x,changes,"parallel-crease-nudge")}
 }
 return out;
}
function proposeRepair(raw){
 let original;try{original=normalizeCandidate(raw)}catch(e){return {status:"manual",reason:"invalid-input",original:clone(raw),attempts:[]}}
 const row=evaluate(original);if(row.status==="passed")return {status:"unchanged",original,attempts:[]};
 const attempts=[];
 for(const option of options(original,row)){
  const result=evaluate(option.draft);attempts.push({changes:option.changes,reason:option.reason,passed:result.status==="passed",diagnostics:result.diagnostics});
  if(result.status==="passed")return {status:"proposed",original,proposed:option.draft,changes:option.changes,reason:option.reason,originalDiagnostics:row.diagnostics,attempts,report:result.report}
 }
 return {status:"manual",original,reason:"no-bounded-repair",originalDiagnostics:row.diagnostics,attempts}
}
// Only rows that actually failed a build are considered. Duplicate IDs and
// malformed input require explicit user correction, not renaming or coercion.
function proposeBatchRepairs(items,result){
 if(!result?.complete||!Array.isArray(items)||items.length!==result.summary.total)throw Error("Complete batch before repair");
 return result.rows.filter(r=>r.status==="failed"||r.status==="error"&&!r.diagnostics.includes("duplicate-id")).map(r=>({index:r.index,id:r.id,...proposeRepair(items[r.index])}));
}
// User chooses indices explicitly. Revalidation by the normal queue is mandatory.
function applyRepairProposals(items,proposals,indices){
 if(!Array.isArray(indices)||new Set(indices).size!==indices.length)throw Error("Invalid repair selection");
 const out=clone(items),history=[];
 for(const index of indices){const p=proposals.find(x=>x.index===index);if(!p||p.status!=="proposed"||JSON.stringify(normalizeCandidate(out[index]))!==JSON.stringify(p.original))throw Error("Repair proposal is stale");
  const verified=proposeRepair(out[index]);if(verified.status!=="proposed"||JSON.stringify(verified.proposed)!==JSON.stringify(p.proposed))throw Error("Repair proposal failed revalidation");
  out[index]=clone(verified.proposed);history.push({index,id:p.id,original:verified.original,proposed:verified.proposed,changes:verified.changes,reason:verified.reason,attempts:verified.attempts})}
 return {items:out,history}
}

return {proposeRepair,proposeBatchRepairs,applyRepairProposals};
})();
const candidateArchive=(()=>{
const {normalizeCandidate,batchCandidate,candidateSignature,diagnoseRow}=batchAuthoring;
// Versioned local candidate archive. Drafts are the source of truth; generated
// SVG and audit outputs are regenerated. No automatic publication.
const copy=v=>JSON.parse(JSON.stringify(v)),MAX=3000000;
const emptyArchive=()=>({schema:1,kind:"workshop-local-archive",works:[]});
const note=v=>{if(typeof v!=="string"||v.length>1000)throw Error("Invalid review note");return v.trim()};
function inspect(d){try{const r=batchCandidate(d);return {passed:r.status==="passed",report:r.report,diagnostics:diagnoseRow(r)}}catch(e){const r={status:"error",error:String(e.message)};return {passed:false,error:r.error,diagnostics:diagnoseRow(r)}}}
function appendRevision(archive,raw,{expectedVersion,reason="",now=new Date().toISOString()}={}){
 const draft=normalizeCandidate(raw),a=copy(archive),w=a.works.find(w=>w.id===draft.id),latest=w?.revisions.at(-1),version=latest?.version||0;
 if(expectedVersion!==version)throw Error("Revision conflict: reload the latest version");
 if(latest&&JSON.stringify(latest.draft)===JSON.stringify(draft))return a;
 if(a.works.length>=500&&!w||version>=100)throw Error("Archive limit exceeded");
 const audit=inspect(draft),rev={version:version+1,created:now,reason:note(reason),draft,signature:candidateSignature(draft),audit,review:{status:"pending",note:""},physical:"not-tested"};
 if(w)w.revisions.push(rev);else a.works.push({id:draft.id,revisions:[rev]});
 if(JSON.stringify(a).length>MAX)throw Error("Archive size limit exceeded; export a backup");
 return a
}
function reviewRevision(archive,id,version,status,text){
 const a=copy(archive),r=a.works.find(w=>w.id===id)?.revisions.at(-1);
 if(!r||r.version!==version)throw Error("Only the latest revision can be reviewed");
 if(!["pending","changes-requested","geometry-reviewed"].includes(status))throw Error("Invalid review status");
 const n=note(text);if(status!=="pending"&&!n)throw Error("Review note required");
 if(status==="geometry-reviewed"){r.audit=inspect(r.draft);if(!r.audit.passed)throw Error("Failed geometry cannot be approved")}
 r.review={status,note:n};return a
}
function archiveIndex(a){return a.works.flatMap(w=>{const r=w.revisions.at(-1);return r.audit.passed?[{id:w.id,signature:r.signature}]:[]})}
function archiveDuplicates(a,draft){const d=normalizeCandidate(draft),sig=candidateSignature(d);return archiveIndex(a).filter(r=>r.id!==d.id&&r.signature===sig).map(r=>r.id)}
function importArchive(text){
 if(typeof text!=="string"||text.length>MAX)throw Error("Archive size limit exceeded");
 const raw=JSON.parse(text);if(raw?.schema!==1||raw.kind!=="workshop-local-archive"||!Array.isArray(raw.works)||raw.works.length>500)throw Error("Invalid archive");
 let a=emptyArchive();const ids=new Set();
 for(const w of raw.works){if(ids.has(w.id)||!Array.isArray(w.revisions)||!w.revisions.length||w.revisions.length>100)throw Error("Invalid revision list");ids.add(w.id);
 for(let i=0;i<w.revisions.length;i++){const r=w.revisions[i];if(r.version!==i+1||r.draft?.id!==w.id||typeof r.created!=="string"||!Number.isFinite(Date.parse(r.created)))throw Error("Invalid revision sequence");
 a=appendRevision(a,r.draft,{expectedVersion:i,reason:r.reason,now:r.created});if(a.works.at(-1).revisions.length!==i+1)throw Error("Duplicate revision");
 // Imported approval is not trusted; every revision receives fresh audit and pending review.
 }}
 return a
}
function saveBatchToArchive(archive,items,result,history=[],now=new Date().toISOString()){
 if(!result?.complete||items.length!==result.summary.total)throw Error("Complete batch before archiving");
 let a=copy(archive),saved=0,skipped=0;
 for(const row of result.rows){if(!["passed","variant"].includes(row.status)){skipped++;continue}
 const d=normalizeCandidate(items[row.index]);if(d.id!==row.id)throw Error("Batch input changed");
 const w=a.works.find(w=>w.id===d.id);if(w){skipped++;continue} // revisions require explicit edit
 let version=0;
 for(const h of history.filter(h=>h.index===row.index&&h.id===d.id)){a=appendRevision(a,h.original,{expectedVersion:version,reason:"Before repair",now});version=a.works.find(w=>w.id===d.id).revisions.length}
 a=appendRevision(a,d,{expectedVersion:version,reason:"Batch candidate",now});saved++;
 }
 return {archive:a,saved,skipped}
}

return {emptyArchive,appendRevision,reviewRevision,archiveIndex,archiveDuplicates,importArchive,saveBatchToArchive};
})();
const editorModule=(()=>{
const {newDraft,newFold,normalizeDraft,importDraft,buildDraft}=authoring;const {templateSpecs,templateDraft,normalizeTemplate,importTemplate,buildTemplate,snapCreasePoint}=templateAuthoring;const {compileRecipe}=rigid;const {exampleBatch,parseBatch,createBatchQueue,advanceBatch,batchSnapshot,checkpointBatch,restoreBatch,mergeCandidateIndex,exportBatch}=batchAuthoring;const {proposeBatchRepairs,applyRepairProposals}=repairAuthoring;const {emptyArchive,appendRevision,reviewRevision,archiveIndex,archiveDuplicates,importArchive,saveBatchToArchive}=candidateArchive;
const h=React.createElement,KEY="workshop.authoring.v1",T=(lang,ko,en)=>lang==="en"?en:ko;
const clone=x=>JSON.parse(JSON.stringify(x));
function load(){try{const v=localStorage.getItem(KEY);if(v)return importDraft(v)}catch{}return newDraft()}
function download(name,text,type){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
const button=(label,onClick,disabled=false,primary=false)=>h("button",{type:"button",className:primary?"primary":"secondary",onClick,disabled},label);
const field=(label,value,onChange,props={})=>h("label",{className:"editor-field"},h("span",null,label),h("input",{...props,value:value??"",onChange:e=>onChange(e.target.value)}));
const select=(label,value,onChange,items)=>h("label",{className:"editor-field"},h("span",null,label),h("select",{value,onChange:e=>onChange(e.target.value)},items.map(([v,t])=>h("option",{key:v,value:v},t))));
const numProps={type:"number",step:"any"};
// Show the material outline before the selected fold, not a decorative diagram.
function CreasePlan({draft,step,onPoint,nextPoint,lang,snap}){
 const s=draft.steps[step],w=Number(draft.width)||150,z=Number(draft.height)||150;
 let faces=[],warning=false;
 try{if(step>0){const prefix=buildDraft({...draft,steps:draft.steps.slice(0,step)});const c=compileRecipe(prefix.recipe);faces=c.sample(step-1,1).map(q=>q.v.map(p=>[p[0]*100,p[2]*100]))}else faces=[[[-w/2,-z/2],[-w/2,z/2],[w/2,z/2],[w/2,-z/2]]]}catch{warning=true}
 const a=s.a.map(Number),b=s.b.map(Number),pts=faces.flat().filter(p=>p.every(Number.isFinite)),all=[...pts,a,b].filter(p=>p.every(Number.isFinite));
 const lo=[0,1].map(i=>Math.min(-20,...all.map(p=>p[i]))),hi=[0,1].map(i=>Math.max(20,...all.map(p=>p[i]))),pad=Math.max(10,.08*Math.max(hi[0]-lo[0],hi[1]-lo[1]));
 const view=[lo[0]-pad,lo[1]-pad,hi[0]-lo[0]+2*pad,hi[1]-lo[1]+2*pad],r=Math.max(view[2],view[3])*.015;
 const line=sub2(b,a),len=Math.hypot(...line),normal=len>0?[-Number(s.side)*line[1]/len,Number(s.side)*line[0]/len]:[0,0];
 const span=Math.hypot(view[2],view[3])*2,mid=a.map((v,i)=>(v+b[i])/2),p1=mid.map((v,i)=>v-line[i]/(len||1)*span),p2=mid.map((v,i)=>v+line[i]/(len||1)*span);
 const clip=poly=>{const out=[],dist=p=>normal[0]*(p[0]-a[0])+normal[1]*(p[1]-a[1]);for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],x=dist(p),y=dist(q);if(x>=0)out.push(p);if(x*y<0)out.push(p.map((v,k)=>v+(q[k]-v)*x/(x-y)))}return out};
 const points=p=>p.map(v=>v.join(",")).join(" ");
 return h("div",null,h("p",{className:"muted"},T(lang,"접기선의 "+nextPoint+"점을 종이 위에서 선택하거나 좌표를 입력하세요.","Select crease point "+nextPoint+" on the paper or enter coordinates.")),warning?h("p",{role:"alert",className:"editor-error"},T(lang,"이전 단계부터 수정해야 합니다.","Correct the previous steps first.")):null,h("svg",{className:"editor-plan",viewBox:view.join(" "),role:"img","aria-label":T(lang,"접기선과 움직이는 종이 영역","Crease and moving paper region"),onPointerDown:e=>{const svg=e.currentTarget,m=svg.getScreenCTM();if(!m)return;const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(m.inverse());const raw=[q.x,q.y],scale=Math.max(.001,Math.min(Math.hypot(m.a,m.b),Math.hypot(m.c,m.d))),hit=snap?snapCreasePoint(raw,faces,12/scale):{point:raw,kind:"free"};onPoint(hit.kind==="free"?hit.point.map(x=>Math.round(x*10)/10):hit.point)}},faces.map((p,i)=>h("polygon",{key:"f"+i,points:points(p),fill:"#b6cec0",stroke:"#426453",strokeWidth:r*.24})),faces.map((p,i)=>h("polygon",{key:"m"+i,points:points(clip(p)),fill:"#da9b61",fillOpacity:.5})),len>0?h("line",{x1:p1[0],y1:p1[1],x2:p2[0],y2:p2[1],stroke:"#a4512b",strokeWidth:r*.4,strokeDasharray:r+" "+r*.65}):null,...[a,b].map((p,i)=>h("g",{key:i},h("circle",{cx:p[0],cy:p[1],r,fill:i===0?"#305e4b":"#a4512b"}),h("text",{x:p[0]+r*1.4,y:p[1]-r*.5,fontSize:r*2.5,fill:"#263c33"},i===0?"A":"B")))),h("small",{className:"muted"},T(lang,"주황색 영역: 움직일 종이 · 에디터 전용 표시","Orange: moving paper · authoring guide only")))
}
const sub2=(a,b)=>a.map((x,i)=>x-b[i]);
function FlatEditor({lang,Scene}){
 const t=(ko,en)=>T(lang,ko,en),[draft,setDraft]=useState(load),[step,setStep]=useState(0),[nextPoint,setNextPoint]=useState("A"),[result,setResult]=useState(null),[error,setError]=useState(""),[notice,setNotice]=useState(""),[json,setJson]=useState(""),[phase,setPhase]=useState("1"),[loop,setLoop]=useState(false),[snap,setSnap]=useState(true);
 const index=Math.min(step,draft.steps.length-1),s=draft.steps[index];
 const change=d=>{setDraft(d);setResult(null);setError("");setNotice("");setLoop(false)};
 const update=(k,v)=>change({...draft,[k]:v});
 const updateStep=(k,v)=>change({...draft,steps:draft.steps.map((q,i)=>i===index?{...q,[k]:v}:q)});
 const point=(name,i,v)=>updateStep(name,s[name].map((x,j)=>i===j?v:x));
 const handlePoint=v=>{updateStep(nextPoint.toLowerCase(),v);setNextPoint(nextPoint==="A"?"B":"A")};
 const choose=i=>{setStep(i);setPhase("1");setLoop(false);setNextPoint("A")};
 const validate=()=>{try{const r=buildDraft(draft);const model=createRecipeModel(r.recipe);setResult({...r,model});setError("");setNotice(r.report.passed?t("기하학적 검사 통과 · 실물 검증 전","Geometry checks passed · physical test pending"):t("검사 오류가 있습니다. 내보내기 전에 수정하세요.","Audit failed. Correct before export."));setPhase("1")}catch(e){setResult(null);setError(String(e.message));setNotice("")}};
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(normalizeDraft(draft)));setNotice(t("이 브라우저에 초안을 저장했습니다.","Draft saved in this browser."));setError("")}catch(e){setError(String(e.message))}};
 const restore=()=>{try{const v=localStorage.getItem(KEY);if(!v)throw Error("No saved draft");change(importDraft(v));choose(0);setNotice(t("저장한 초안을 불러왔습니다.","Saved draft loaded."))}catch(e){setError(String(e.message))}};
 const add=()=>{const n=newFold();n.a=[-Number(draft.width)/2,0];n.b=[Number(draft.width)/2,0];change({...draft,steps:[...draft.steps,n]});choose(draft.steps.length)};
 const remove=()=>{if(draft.steps.length===1)return;change({...draft,steps:draft.steps.filter((_,i)=>i!==index)});choose(Math.max(0,index-1))};
 const reorder=delta=>{const j=index+delta;if(j<0||j>=draft.steps.length)return;const a=[...draft.steps];[a[index],a[j]]=[a[j],a[index]];change({...draft,steps:a});choose(j)};
 const report=result?.report,model=result?.model;
 return h("div",{className:"editor"},h("a",{href:"#lab",className:"back"},t("‹ 공작 연구실","‹ Research lab")),h("h1",null,t("작품 제작 에디터","Craft authoring editor")),h("p",{className:"muted"},t("공통 엔진으로 제작하는 초안입니다. 현재 평면 접기 중심으로 지원하며, 마지막 단계만 입체 각도 접기가 가능합니다.","Local draft authoring using the shared engine. Flat folds only, except an optional terminal angled fold.")),
 h("div",{className:"editor-actions"},button(t("새 초안","New draft"),()=>{change(newDraft());choose(0)}),button(t("저장","Save"),save),button(t("불러오기","Load"),restore)),
 h("div",{className:"editor-grid"},h("section",{className:"editor-panel"},h("h2",null,t("종이와 작품","Paper and craft")),field("ID",draft.id,v=>update("id",v),{maxLength:60}),field(t("한국어 제목","Korean title"),draft.ko,v=>update("ko",v)),field(t("영어 제목","English title"),draft.en,v=>update("en",v)),h("div",{className:"editor-fields"},field(t("가로 (mm)","Width (mm)"),draft.width,v=>update("width",v),numProps),field(t("세로 (mm)","Height (mm)"),draft.height,v=>update("height",v),numProps),field(t("앞면","Front"),draft.front,v=>update("front",v),{type:"color"}),field(t("뒷면","Back"),draft.back,v=>update("back",v),{type:"color"}),field(t("명목 두께 (mm)","Nominal thickness (mm)"),draft.thickness,v=>update("thickness",v),numProps)),h("h2",null,t("제작 순서","Steps")),h("div",{className:"editor-step-list"},draft.steps.map((q,i)=>h("button",{type:"button",key:i,className:"editor-step", "aria-current":i===index?"step":undefined,onClick:()=>choose(i)},(i+1)+". "+(q[lang]||q.ko)))),h("div",{className:"editor-actions"},button(t("단계 추가","Add"),add,draft.steps.length>=16),button("↑",()=>reorder(-1),index===0),button("↓",()=>reorder(1),index===draft.steps.length-1),button(t("삭제","Delete"),remove,draft.steps.length===1))),
 h("section",{className:"editor-panel"},h("h2",null,(index+1)+". "+t("접기 명령","Fold command")),field(t("한국어 설명","Korean label"),s.ko,v=>updateStep("ko",v)),field(t("영어 설명","English label"),s.en,v=>updateStep("en",v)),h("label",{className:"editor-snap"},h("input",{type:"checkbox",checked:snap,onChange:e=>setSnap(e.target.checked)}),t("모서리·중점·변 자동 정렬","Snap to corners, midpoints and edges")),h(CreasePlan,{draft,step:index,onPoint:handlePoint,nextPoint,lang,snap}),h("div",{className:"editor-fields"},...["a","b"].flatMap(k=>[0,1].map(i=>field(k.toUpperCase()+" "+["X","Z"][i]+" (mm)",s[k][i],v=>point(k,i,v),numProps))),select(t("움직일 방향","Moving side"),s.side,v=>updateStep("side",Number(v)),[[-1,t("A→B 오른쪽 영역","Right of A→B")],[1,t("A→B 왼쪽 영역","Left of A→B")]]),field(t("접기 각도 (°)","Angle (°)"),s.angle,v=>updateStep("angle",v),numProps)),h("p",{className:"muted"},t("양수: 앞으로 접기 · 음수: 뒤로 접기","Positive: fold toward viewer · negative: fold away")),button(t("검사 및 미리 보기","Validate and preview"),validate,false,true))),
 error?h("p",{role:"alert",className:"editor-error"},error):null,notice?h("p",{role:"status",className:"editor-notice"},notice):null,
 model?h("section",{className:"editor-panel editor-preview"},h("h2",null,t("실제 엔진 미리 보기","Engine preview")),h("div",{className:"editor-actions"},button(t("자동 반복","Loop"),()=>setLoop(v=>!v)),button(t("완성 형태","Final shape"),()=>{choose(model.steps-1);setPhase("1")}),button(t("이전","Previous"),()=>choose(index-1),index===0),button(t("다음","Next"),()=>choose(index+1),index===model.steps-1)),loop?h(Scene,{key:index,model,step:index,animated:true}):h("div",{className:"fold-stage",dangerouslySetInnerHTML:{__html:model.scene(index,Number(phase),model.stepCameras[index])}}),h("label",{className:"editor-field"},h("span",null,t("진행 위치","Phase")+" "+Math.round(Number(phase)*100)+"%"),h("input",{type:"range",min:0,max:1,step:.01,value:phase,onChange:e=>{setLoop(false);setPhase(e.target.value)}})),h("div",{className:"editor-audits"},...[[t("면적·연결성","Area and seams"),report.geometry.passed],[t("충돌 표본","Contact samples"),report.contact.passed],[t("겹침 순서","Layer order"),report.layers.passed]].map(([label,ok])=>h("span",{key:label,className:ok?"editor-ok":"editor-error"},label+" · "+(ok?t("통과","Pass"):t("실패","Fail"))))),h("small",{className:"muted"},t("관통 "+report.contact.crossings+"건 · 층 순서 미해결 "+report.layers.unresolved+"건 · 실물 검증 전","Crossings "+report.contact.crossings+" · unresolved layers "+report.layers.unresolved+" · physical test pending")),h("div",{className:"editor-actions"},button(t("엔진 레시피 JSON","Engine recipe JSON"),()=>download(result.draft.id+".recipe.json",JSON.stringify(result.recipe,null,2),"application/json"),!report.passed),button(t("완성 SVG","Final SVG"),()=>download(result.draft.id+".svg",model.scene(model.steps-1,1,model.camera),"image/svg+xml"),!report.passed))):null,
 h("section",{className:"editor-panel"},h("h2",null,t("초안 가져오기·내보내기","Draft import / export")),h("textarea",{value:json,onChange:e=>setJson(e.target.value),rows:5,maxLength:64000,placeholder:t("초안 JSON을 붙여 넣으세요.","Paste draft JSON here.")}),h("div",{className:"editor-actions"},button(t("현재 초안 JSON","Current draft JSON"),()=>{try{setJson(JSON.stringify(normalizeDraft(draft),null,2));setError("")}catch(e){setError(String(e.message))}}),button(t("JSON 가져오기","Import JSON"),()=>{try{change(importDraft(json));choose(0)}catch(e){setError(String(e.message))}}),button(t("초안 파일 저장","Download draft"),()=>{try{const v=normalizeDraft(draft);download(v.id+".draft.json",JSON.stringify(v,null,2),"application/json")}catch(e){setError(String(e.message))}})),h("p",{className:"muted"},t("초안은 공개 작품 목록에 자동 등록되지 않습니다.","Drafts are not automatically published to the craft catalog."))))
}

const TEMPLATE_KEY="workshop.template.v2";
function loadTemplate(){try{const v=localStorage.getItem(TEMPLATE_KEY);if(v)return importTemplate(v)}catch{}return templateDraft()}
function TemplateEditor({lang,Scene}){
 const t=(ko,en)=>T(lang,ko,en),[draft,setDraft]=useState(loadTemplate),[result,setResult]=useState(null),[error,setError]=useState(""),[notice,setNotice]=useState(""),[step,setStep]=useState(0),[phase,setPhase]=useState("1"),[loop,setLoop]=useState(false),[json,setJson]=useState("");
 const spec=templateSpecs.find(s=>s.id===draft.template),change=d=>{setDraft(d);setResult(null);setError("");setNotice("");setStep(0);setLoop(false);setPhase("1")},update=(k,v)=>change({...draft,[k]:v});
 const validate=()=>{try{const r=buildTemplate(draft),model=createRecipeModel(r.recipe,r.profiles,r.visual);setResult({...r,model});setStep(0);setPhase("1");setLoop(false);setError("");setNotice(r.report.passed?t("검사 통과 · 실물 검증 전","Audit passed · physical test pending"):t("검사 실패 · 조건을 수정하세요.","Audit failed · adjust parameters."))}catch(e){setResult(null);setError(String(e.message));setNotice("")}};
 const action=fn=>()=>{try{fn();setError("")}catch(e){setError(String(e.message))}};
 const m=result?.model,q=result?.report;
 return h("div",{className:"editor"},h("p",{className:"muted"},t("검증된 공통 동작을 시작 구조와 함께 재사용합니다. 다른 작품의 임의 단계에 추가하는 기능은 아직 지원하지 않습니다.","Reuse tested mechanisms with compatible starting geometry. Arbitrary append/merge is not supported yet.")),
 h("div",{className:"editor-grid"},h("section",{className:"editor-panel"},h("h2",null,t("동작 템플릿","Mechanism template")),select(t("종류","Type"),draft.template,v=>change(templateDraft(v)),templateSpecs.map(s=>[s.id,s[lang]])),field("ID",draft.id,v=>update("id",v)),field(t("한국어 제목","Korean title"),draft.ko,v=>update("ko",v)),field(t("영어 제목","English title"),draft.en,v=>update("en",v)),h("div",{className:"editor-fields"},field(t("첫 종이 앞면","First sheet front"),draft.front,v=>update("front",v),{type:"color"}),field(t("뒷면","Back"),draft.back,v=>update("back",v),{type:"color"}),["insert","retention"].includes(draft.template)?field(t("두 번째 종이 앞면","Second sheet front"),draft.secondFront,v=>update("secondFront",v),{type:"color"}):null,field(t("명목 두께 (mm)","Nominal thickness (mm)"),draft.thickness,v=>update("thickness",v),{...numProps,min:.01,max:2})),h("div",{className:"editor-actions"},button(t("저장","Save"),action(()=>{localStorage.setItem(TEMPLATE_KEY,JSON.stringify(normalizeTemplate(draft)));setNotice(t("템플릿 초안 저장","Template draft saved"))})),button(t("불러오기","Load"),action(()=>{const v=localStorage.getItem(TEMPLATE_KEY);if(!v)throw Error("No saved template");change(importTemplate(v))})))),
 h("section",{className:"editor-panel"},h("h2",null,t("동작 설정","Mechanism settings")),spec.params.length?spec.params.map(([k,ko,en,min,max,step])=>field(t(ko,en),draft.params[k],v=>update("params",{...draft.params,[k]:v}),{type:"number",min,max,step})):h("p",{className:"muted"},t("검증된 고정 연동 구조입니다.","Fixed linked geometry.")),h("p",{className:"muted"},t("재료 연결성·접촉·층 순서와 해당 동작의 삽입/이탈 조건을 검사합니다.","Checks seams, contacts, layer order and applicable insertion/retention conditions.")),button(t("검사 및 생성","Validate and generate"),validate,false,true))),
 error?h("p",{role:"alert",className:"editor-error"},error):null,notice?h("p",{role:"status",className:"editor-notice"},notice):null,
 m?h("section",{className:"editor-panel editor-preview"},h("h2",null,t("생성된 단계","Generated steps")),h("div",{className:"editor-step-list"},m.labels.map((l,i)=>h("button",{type:"button",key:i,className:"editor-step","aria-current":step===i?"step":undefined,onClick:()=>{setStep(i);setPhase("1");setLoop(false)}},(i+1)+". "+l[lang==="en"?1:0]))),h("div",{className:"editor-actions"},button(t("자동 반복","Loop"),()=>setLoop(v=>!v)),button(t("완성 형태","Final shape"),()=>{setStep(m.steps-1);setPhase("1");setLoop(false)})),loop?h(Scene,{key:step,model:m,step,animated:true}):h("div",{className:"fold-stage",dangerouslySetInnerHTML:{__html:m.scene(step,Number(phase),m.stepCameras[step])}}),h("label",{className:"editor-field"},h("span",null,t("진행 위치","Phase")+" "+Math.round(Number(phase)*100)+"%"),h("input",{type:"range",min:0,max:1,step:.01,value:phase,onChange:e=>{setPhase(e.target.value);setLoop(false)}})),h("div",{className:"editor-audits"},...[[t("면적·연결","Geometry"),q.geometry.passed],[t("접촉","Contacts"),q.contact.passed],[t("층 순서","Layer order"),q.layers.passed],...q.extra.map((r,i)=>[t(r.kind==="insertion"?"삽입":"이탈 방향 검사",r.kind)+" "+(i+1),r.passed])].map(([label,ok],i)=>h("span",{key:i,className:ok?"editor-ok":"editor-error"},label+" · "+(ok?t("통과","Pass"):t("실패","Fail"))))),h("div",{className:"editor-actions"},button(t("엔진 콘텐츠 JSON","Engine content JSON"),()=>download(result.draft.id+".content.json",JSON.stringify({schema:1,recipe:result.recipe,profiles:result.profiles,visual:result.visual,metadata:{ko:result.draft.ko,en:result.draft.en,physical:"not-tested"}},null,2),"application/json"),!q.passed),button(t("완성 SVG","Final SVG"),()=>download(result.draft.id+".svg",m.scene(m.steps-1,1,m.camera),"image/svg+xml"),!q.passed))):null,
 h("section",{className:"editor-panel"},h("h2",null,t("템플릿 초안 JSON","Template draft JSON")),h("textarea",{value:json,onChange:e=>setJson(e.target.value),rows:5,maxLength:64000}),h("div",{className:"editor-actions"},button(t("현재 JSON","Current JSON"),action(()=>setJson(JSON.stringify(normalizeTemplate(draft),null,2)))),button(t("가져오기","Import"),action(()=>change(importTemplate(json)))),button(t("초안 파일 저장","Download draft"),action(()=>{const d=normalizeTemplate(draft);download(d.id+".draft.json",JSON.stringify(d,null,2),"application/json")})))))
}
const ARCHIVE_KEY="workshop.candidate-archive.v1";
function readArchive(){const raw=localStorage.getItem(ARCHIVE_KEY);if(!raw)return emptyArchive();const a=JSON.parse(raw);if(a?.schema!==1||a.kind!=="workshop-local-archive"||!Array.isArray(a.works))throw Error("Invalid local archive; restore a backup");return a}
function writeArchive(a){localStorage.setItem(ARCHIVE_KEY,JSON.stringify(a));return a}
function ArchiveEditor({lang}){
 const t=(ko,en)=>T(lang,ko,en),[archive,setArchive]=useState(()=>{try{return readArchive()}catch{return emptyArchive()}}),[id,setId]=useState(""),[version,setVersion]=useState(0),[json,setJson]=useState(""),[reason,setReason]=useState(""),[reviewNote,setReviewNote]=useState(""),[backup,setBackup]=useState(""),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const work=archive.works.find(w=>w.id===id),rev=work?.revisions.find(r=>r.version===version),latest=work?.revisions.at(-1),duplicates=rev?archiveDuplicates(archive,rev.draft):[];
 const action=fn=>()=>{try{fn();setError("")}catch(e){setError(String(e.message))}};
 const choose=(w,v=w.revisions.at(-1).version)=>{const r=w.revisions.find(r=>r.version===v);setId(w.id);setVersion(v);setJson(JSON.stringify(r.draft,null,2));setReason("");setReviewNote(r.review.note);setNotice("")};
 const save=()=>{const d=JSON.parse(json),current=readArchive(),existing=current.works.find(w=>w.id===d.id);if(existing&&(!work||work.id!==d.id||version!==latest.version))throw Error("Select latest revision before updating an existing ID");const a=appendRevision(current,d,{expectedVersion:existing?version:0,reason});writeArchive(a);setArchive(a);choose(a.works.find(w=>w.id===d.id));setNotice(t("버전 저장 완료","Revision saved"))};
 const review=status=>{const a=reviewRevision(readArchive(),id,version,status,reviewNote);writeArchive(a);setArchive(a);setNotice(t("검수 상태 저장","Review status saved"))};
 const statusLabel={pending:t("검수 대기","Pending"),"changes-requested":t("수정 요청","Changes requested"),"geometry-reviewed":t("기하 검수 완료","Geometry reviewed")};
 return h("div",{className:"editor"},h("a",{href:"#lab",className:"back"},t("‹ 공작 연구실","‹ Research lab")),h("h1",null,t("콘텐츠 저장소","Candidate archive")),h("p",{className:"muted"},t("이 브라우저에 버전별 원본을 저장합니다. 공개 등록 및 실물 검증은 별도입니다.","Versioned drafts are stored in this browser. Publication and physical validation are separate.")),
 h("div",{className:"editor-grid"},h("section",{className:"editor-panel"},h("h2",null,t("보관 작품","Archived candidates")+" ("+archive.works.length+")"),h("div",{className:"editor-actions"},button(t("새 초안","New draft"),()=>{setId("");setVersion(0);setJson(JSON.stringify(newDraft(),null,2));setReason("");setReviewNote("")}),button(t("새로고침","Reload"),action(()=>{setArchive(readArchive());setId("");setVersion(0);setJson("")}))),h("div",{className:"editor-step-list"},archive.works.map(w=>h("button",{type:"button",key:w.id,className:"editor-step","aria-current":w.id===id?"step":undefined,onClick:()=>choose(w)},w.revisions.at(-1).draft[lang]+" · v"+w.revisions.length))),work?h("div",{className:"editor-step-list"},work.revisions.map(r=>h("button",{type:"button",key:r.version,className:"editor-step","aria-current":version===r.version?"step":undefined,onClick:()=>choose(work,r.version)},"v"+r.version+" · "+statusLabel[r.review.status]+" · "+(r.audit.passed?t("검사 통과","Passed"):t("검사 실패","Failed"))))):null),
 h("section",{className:"editor-panel"},h("h2",null,t("초안 및 버전","Draft and revision")),h("textarea",{value:json,onChange:e=>setJson(e.target.value),rows:12,maxLength:64000}),field(t("변경 사유","Revision reason"),reason,setReason,{maxLength:1000}),button(t("새 버전 저장","Save revision"),action(save),!json,true),rev?h("div",{className:"editor"},h("small",null,"v"+rev.version+" · "+rev.created),h("small",null,rev.reason),h("span",{className:rev.audit.passed?"editor-ok":"editor-error"},rev.audit.passed?t("기하 검사 통과","Geometry audit passed"):t("검사 실패","Audit failed")),h("small",{className:"muted"},(rev.audit.diagnostics||[]).join(", ")),h("small",{className:"muted"},t("유사 구조 보관 후보: ","Similar archived candidates: ")+(duplicates.join(", ")||"—")),h("small",{className:"muted"},t("실물 검증 전 · 공개 미등록","Physical test pending · unpublished"))):null)),
 rev?h("section",{className:"editor-panel"},h("h2",null,t("검수 상태","Review state")+" · "+statusLabel[rev.review.status]),field(t("검수 기록","Review note"),reviewNote,setReviewNote,{maxLength:1000}),h("div",{className:"editor-actions"},button(t("수정 요청","Request changes"),action(()=>review("changes-requested")),version!==latest.version),button(t("기하 검수 완료","Mark geometry reviewed"),action(()=>review("geometry-reviewed")),version!==latest.version||!rev.audit.passed,true),button(t("검수 대기로","Reset to pending"),action(()=>review("pending")),version!==latest.version)),h("small",{className:"muted"},t("기하 검수는 실제 사용 가능성이나 공개 승인을 의미하지 않습니다.","Geometry review does not certify physical function or publication."))):null,
 h("section",{className:"editor-panel"},h("h2",null,t("백업 및 복원","Backup and restore")),h("div",{className:"editor-actions"},button(t("전체 백업 저장","Download archive"),action(()=>download("workshop-archive.json",JSON.stringify(readArchive(),null,2),"application/json")))),h("textarea",{value:backup,onChange:e=>setBackup(e.target.value),rows:5,maxLength:3000000,placeholder:t("백업 JSON 붙여넣기","Paste backup JSON")}),button(t("백업 복원 (전체 교체)","Restore backup (replace all)"),action(()=>{if(!window.confirm(t("현재 저장소를 백업으로 교체할까요? 먼저 기존 백업을 저장하세요.","Replace current archive? Download a backup first.")))return;const a=importArchive(backup);writeArchive(a);setArchive(a);setId("");setVersion(0);setJson("");setNotice(t("복원 및 재검사 완료 · 검수 대기","Restored and rechecked · review pending"))}),!backup),h("small",{className:"muted"},t("브라우저 데이터를 삭제하면 저장소가 사라질 수 있으니 백업을 보관하세요.","Keep a backup: clearing browser data can remove the archive."))),
 error?h("p",{role:"alert",className:"editor-error"},error):null,notice?h("p",{role:"status",className:"editor-notice"},notice):null)
}
function BatchEditor({lang}){
 const t=(ko,en)=>T(lang,ko,en),[json,setJson]=useState(()=>JSON.stringify(exampleBatch(),null,2)),[result,setResult]=useState(null),[error,setError]=useState(""),[variants,setVariants]=useState(false),[status,setStatus]=useState("idle"),[known,setKnown]=useState(()=>{try{return JSON.parse(localStorage.getItem("workshop.candidate-index.v1")||"[]")}catch{return []}}),[notice,setNotice]=useState(""),[proposals,setProposals]=useState([]),[selected,setSelected]=useState([]),[history,setHistory]=useState([]);
 const queue=useRef(null),timer=useRef(null),active=useRef(false);
 const stop=()=>{active.current=false;if(timer.current!==null){clearTimeout(timer.current);timer.current=null}};
 useEffect(()=>()=>stop(),[]);
 const stepQueue=()=>{if(!active.current||!queue.current)return;try{advanceBatch(queue.current);const snapshot=batchSnapshot(queue.current);setResult(snapshot);if(snapshot.complete){stop();setStatus("complete")}else timer.current=setTimeout(stepQueue,0)}catch(e){stop();setStatus("paused");setError(String(e.message))}};
 const resume=()=>{if(!queue.current||active.current||batchSnapshot(queue.current).complete)return;active.current=true;setStatus("running");timer.current=setTimeout(stepQueue,0)};
 const pause=()=>{stop();setStatus("paused")};
 const saveCheckpoint=()=>{try{if(!queue.current)throw Error("No active queue");localStorage.setItem("workshop.batch-checkpoint.v1",JSON.stringify(checkpointBatch(queue.current)));setNotice(t("현재 위치를 저장했습니다. 복원할 때 완료 항목은 다시 검증합니다.","Checkpoint saved. Completed items are revalidated on restore."))}catch(e){setError(String(e.message))}};
 const loadCheckpoint=()=>{setProposals([]);setSelected([]);setHistory([]);stop();try{const raw=localStorage.getItem("workshop.batch-checkpoint.v1");if(!raw)throw Error("No checkpoint saved");const cp=JSON.parse(raw);queue.current=restoreBatch(cp);setJson(JSON.stringify(cp.items,null,2));const r=batchSnapshot(queue.current);setResult(r);setStatus(r.complete?"complete":"paused");setError("");setNotice(t("저장 위치 복원 완료","Checkpoint restored"))}catch(e){setStatus("paused");setError(String(e.message))}};
 const remember=()=>{try{if(!result?.complete)throw Error("Complete the queue first");const next=mergeCandidateIndex(known,result);localStorage.setItem("workshop.candidate-index.v1",JSON.stringify(next));setKnown(next);setNotice(t("통과 후보의 ID와 구조를 저장했습니다.","Passed candidate IDs and signatures saved."))}catch(e){setError(String(e.message))}};
 const resetIndex=()=>{if(!window.confirm(t("이 브라우저의 후보 비교 기록을 삭제할까요?","Clear the candidate index in this browser?")))return;try{localStorage.removeItem("workshop.candidate-index.v1");setKnown([]);setNotice(t("비교 기록을 비웠습니다.","Candidate index cleared."))}catch(e){setError(String(e.message))}};
 const diagnosticLabels={"duplicate-id":t("중복 ID — 다른 이름 사용","Duplicate ID — choose another ID"),"crease-outside":t("현재 종이 내부를 가르는 접기선 지정","Move crease through the current paper"),"nonflat-prefix":t("중간 단계를 180° 접기로 수정","Use a flat fold before the final step"),"invalid-color":t("6자리 HEX 색상 확인","Check six-digit HEX color"),"invalid-input":t("입력값 및 스키마 확인","Check draft schema and values"),geometry:t("종이 연결 및 면적 확인","Check paper seams and area"),crossing:t("접기 방향·각도 확인","Check fold direction and angle"),"layer-order":t("겹침 순서 검토","Review layer order"),retention:t("차단 날개 길이·이탈 경로 확인","Check flap length and extraction path"),insertion:t("삽입 깊이·여유 공간 확인","Check insertion depth and clearance")};
 const change=v=>{setProposals([]);setSelected([]);setHistory([]);stop();queue.current=null;setStatus("idle");setJson(v);setResult(null);setError("");setNotice("")};
 const run=()=>{setProposals([]);setSelected([]);setHistory([]);stop();try{queue.current=createBatchQueue(parseBatch(json),[...new Map([...known,...archiveIndex(readArchive())].map(v=>[v.id,v])).values()]);setResult(batchSnapshot(queue.current));setError("");setNotice("");resume()}catch(e){queue.current=null;setStatus("idle");setResult(null);setError(String(e.message))}};
 const suggest=()=>{try{const p=proposeBatchRepairs(parseBatch(json),result);setProposals(p);setSelected(p.filter(x=>x.status==="proposed").map(x=>x.index));setError("");setNotice(t("수정 후보를 검토하고 적용할 항목을 선택하세요.","Review proposals and select which to apply."))}catch(e){setError(String(e.message))}};
 const apply=()=>{try{const next=applyRepairProposals(parseBatch(json),proposals,selected);const q=createBatchQueue(next.items,queue.current?.known||known);stop();queue.current=q;setJson(JSON.stringify(next.items,null,2));setHistory(old=>[...old,...next.history]);setResult(batchSnapshot(q));setProposals([]);setSelected([]);setError("");setNotice(t("선택한 수정안을 적용하고 전체 배치를 재검사합니다.","Selected repairs applied; rechecking the batch."));resume()}catch(e){setError(String(e.message))}};
 const archiveBatch=()=>{try{const out=saveBatchToArchive(readArchive(),parseBatch(json),result,history);writeArchive(out.archive);setNotice(t("저장소 보관 "+out.saved+"개 · 건너뜀 "+out.skipped+"개","Archived "+out.saved+" · skipped "+out.skipped))}catch(e){setError(String(e.message))}};
 const repairLabel={ "retention-clearance":t("차단 날개 길이 보정","Gate length adjustment"),"insertion-depth":t("삽입 깊이 보정","Insertion depth adjustment"),"parallel-crease-nudge":t("접기선 평행 이동","Parallel crease adjustment")};
 const saveHistory=()=>download("workshop-repair-history.json",JSON.stringify({schema:1,kind:"workshop-repair-history",revisions:history},null,2),"application/json");
 const labels={passed:t("대표 후보","Representative"),variant:t("변형 후보","Variant"),failed:t("검사 실패","Audit failed"),error:t("입력 오류","Input error")};
 return h("div",{className:"editor"},h("a",{href:"#lab",className:"back"},t("‹ 공작 연구실","‹ Research lab")),h("h1",null,t("콘텐츠 일괄 제작","Batch authoring")),h("p",{className:"muted"},t("최대 24개 기본/템플릿 초안을 한꺼번에 검사합니다. 대표 후보와 변형을 구분하며 정식 작품으로 자동 등록하지 않습니다.","Audit up to 24 flat or mechanism drafts. Representatives and variants are grouped; nothing is automatically published.")),
 h("section",{className:"editor-panel"},h("h2",null,t("제작 입력","Production input")),h("textarea",{value:json,onChange:e=>change(e.target.value),rows:12,maxLength:512000,disabled:status==="running","aria-label":t("초안 JSON 배열","Draft JSON array")}),h("div",{className:"editor-actions"},button(t("예제 입력","Example input"),()=>change(JSON.stringify(exampleBatch(),null,2)),status==="running"),button(t("일괄 검사 및 생성","Validate and generate batch"),run,status==="running",true),button(t("일시 중단","Pause"),pause,status!=="running"),button(t("이어서 검사","Resume"),resume,status!=="paused"),button(t("진행 저장","Save checkpoint"),saveCheckpoint,!result),button(t("진행 복원","Restore checkpoint"),loadCheckpoint,status==="running")),h("small",{className:"muted"},t("검사는 항목 단위로 실행합니다. 중단은 현재 항목이 끝난 뒤 적용됩니다. 실물 검증은 별도입니다.","Items run individually; pause takes effect between items. Physical validation is separate."))),
 h("div",{className:"editor-actions"},h("span",{className:"muted"},t("저장된 후보 비교 기록: ","Saved candidate index: ")+known.length),button(t("비교 기록 비우기","Clear index"),resetIndex,status==="running"||!known.length)),notice?h("p",{role:"status",className:"editor-notice"},notice):null,error?h("p",{role:"alert",className:"editor-error"},error):null,
 result?h("section",{className:"editor-panel"},h("h2",null,t("제작 결과","Production results")),h("div",{className:"step-progress",role:"progressbar","aria-valuenow":result.processed,"aria-valuemin":0,"aria-valuemax":result.summary.total},h("i",{style:{width:100*result.processed/result.summary.total+"%"}})),h("p",{role:"status",className:"muted"},result.processed+" / "+result.summary.total+" · "+({running:t("검사 중","Running"),paused:t("중단됨","Paused"),complete:t("완료","Complete")}[status]||"")),h("div",{className:"batch-summary"},...[[t("입력","Input"),result.summary.total],[t("대표 후보","Representatives"),result.summary.representatives],[t("변형","Variants"),result.summary.variants],[t("검사 실패","Failed"),result.summary.failed],[t("입력 오류","Errors"),result.summary.errors],[t("실물 검증","Physical verified"),result.summary.physicalVerified]].map(([label,n])=>h("div",{key:label},h("strong",null,n),h("small",null,label)))),h("div",{className:"batch-results"},result.rows.map(r=>h("div",{key:r.index,className:"batch-row"},r.content?h("img",{src:"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(r.content.thumbnail),alt:r.ko,width:96,height:64}):h("div",{className:"batch-placeholder"},"—"),h("div",null,h("strong",null,(lang==="en"?r.en:r.ko)||r.id),h("small",null,r.id),h("small",{className:r.status==="failed"||r.status==="error"?"editor-error":"muted"},labels[r.status]),r.variantOf?h("small",null,t("변형 기준: ","Variant of: ")+r.variantOf):null,r.error?h("small",{className:"editor-error"},r.error):null,...(r.diagnostics||[]).map(k=>h("small",{key:k,className:"editor-error"},diagnosticLabels[k]||k)),r.report&&!r.report.passed?h("small",{className:"editor-error"},t("관통 ","Crossings ")+r.report.crossings+" · "+t("층 미해결 ","Unresolved layers ")+r.report.unresolved+" · "+r.report.extra.filter(q=>!q.passed).map(q=>q.kind).join(", ")):null)))),h("label",{className:"editor-snap"},h("input",{type:"checkbox",checked:variants,onChange:e=>setVariants(e.target.checked)}),t("통과한 변형 후보도 내보내기","Include passed variants")),h("div",{className:"editor-actions"},button(t("후보 콘텐츠 묶음 저장","Download candidate bundle"),()=>download("workshop-candidates.json",JSON.stringify({...exportBatch(result,{includeVariants:variants}),repairHistory:history},null,2),"application/json"),!result.complete||(result.summary.representatives===0&&(!variants||result.summary.variants===0)),true),button(t("후보 비교 기록 저장","Save candidate index"),remember,!result.complete||result.summary.representatives+result.summary.variants===0),button(t("콘텐츠 저장소에 보관","Archive candidates"),archiveBatch,!result.complete||result.summary.representatives+result.summary.variants===0)),h("small",{className:"muted"},t("묶음에는 레시피·시점·완성 SVG·검사 결과가 포함됩니다. 유사도 분류는 기초 규칙이며 작품의 독창성을 인증하지 않습니다.","Bundle includes recipes, view profiles, final SVGs and audit results. Grouping is heuristic, not proof of originality."))):null,
 result?.complete?h("section",{className:"editor-panel"},h("h2",null,t("자동 수정 후보","Repair proposals")),h("p",{className:"muted"},t("검사 실패 항목에 제한된 수정만 제안합니다. 원본은 유지하며 선택 적용 후 다시 검사합니다.","Only bounded repairs are proposed. Originals are retained; selected changes are revalidated.")),h("div",{className:"editor-actions"},button(t("수정 후보 생성","Generate repair proposals"),suggest,result.summary.failed+result.summary.errors===0),button(t("선택 수정안 적용 및 재검사","Apply selected and recheck"),apply,selected.length===0,true),button(t("수정 이력 저장","Download repair history"),saveHistory,history.length===0)),...proposals.map(p=>h("div",{className:"editor-panel",key:p.index},h("strong",null,p.id),p.status==="proposed"?h(React.Fragment,null,h("label",{className:"editor-snap"},h("input",{type:"checkbox",checked:selected.includes(p.index),onChange:e=>setSelected(old=>e.target.checked?[...old,p.index]:old.filter(x=>x!==p.index))}),repairLabel[p.reason]||p.reason),...p.changes.map(c=>h("small",{key:c.path},c.path+" : "+JSON.stringify(c.before)+" → "+JSON.stringify(c.after)+" "+c.unit)),h("small",{className:"editor-ok"},t("수정 후보 검사 통과","Proposal passed checks"))):h("small",{className:"muted"},t("수동 검토 필요","Manual review required")),h("small",{className:"muted"},t("검사 시도 ","Attempts ")+p.attempts.length))),h("small",{className:"muted"},t("현재 작업의 수정 이력: ","Repair history for this session: ")+history.length)):history.length?h("div",{className:"editor-actions"},button(t("수정 이력 저장","Download repair history"),saveHistory)):null)
}
function Editor({lang,Scene}){const [mode,setMode]=useState("flat");return h("div",{className:"editor"},h("div",{className:"editor-actions"},button(T(lang,"기본 접기","Flat folding"),()=>setMode("flat"),false,mode==="flat"),button(T(lang,"복합 동작 템플릿","Mechanism templates"),()=>setMode("template"),false,mode==="template"),button(T(lang,"일괄 제작","Batch authoring"),()=>setMode("batch"),false,mode==="batch"),button(T(lang,"콘텐츠 저장소","Candidate archive"),()=>setMode("archive"),false,mode==="archive")),mode==="flat"?h(FlatEditor,{lang,Scene}):mode==="batch"?h(BatchEditor,{lang}):mode==="archive"?h(ArchiveEditor,{lang}):h(React.Fragment,null,h("a",{href:"#lab",className:"back"},T(lang,"‹ 공작 연구실","‹ Research lab")),h("h1",null,T(lang,"복합 동작 제작","Mechanism authoring")),h(TemplateEditor,{lang,Scene})))}

return {Editor,TemplateEditor,FlatEditor,BatchEditor,ArchiveEditor};
})();
const {Editor}=editorModule;
const h=React.createElement,asset=s=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const route=()=>location.hash.slice(1).split("/").filter(Boolean);
const go=(p)=>{location.hash=p;};
const byId=id=>recipes.find(r=>r.id===id),byGroup=id=>foldCategories.find(c=>c.id===id);
const actual=r=>!!models[r.id]&&!r.engineOnly&&["trial","published"].includes(r.status);
const origami=recipes.filter(r=>r.category==="origami"&&actual(r));
const lab=recipes.filter(r=>models[r.id]&&(!actual(r)||r.category!=="origami"));
const worksIn=id=>origami.filter(r=>groupOf(r)===id);
const icons={boats:"⛵",planes:"✈",tops:"◈",minicars:"▰",toys:"◉",flowers:"✿",animals:"♧",birds:"◇",dinosaurs:"♢",sea:"≋",bugs:"❋",space:"△",gifts:"▣",plants:"♧",decor:"✧",buildings:"⌂",geometry:"⬡",figures:"♙"};
const tr=(lang,ko,en)=>lang==="en"?en:ko;
const name=(r,lang)=>r?.[lang]||r?.ko||"";
function Link({to,children,className="",...props}){return h("a",{href:"#"+to,className,...props},children)}
function Button({children,...props}){return h("button",{type:"button",...props},children)}
function Section({title,children}){return h("section",{className:"section"},h("div",{className:"section-head"},h("h2",null,title)),children)}
function Back({to,children}){return h(Link,{to,className:"back"},"‹ ",children)}
function Empty({children}){return h("div",{className:"empty"},children)}
function Artwork({r}){const image=useMemo(()=>thumbnail(r.id),[r.id]);return h("div",{className:"art recipe-art"},image?h("img",{src:asset(image),alt:r.ko,loading:"lazy",width:480,height:310}):h("span",{className:"muted"},"제작 예정"))}
function Card({r,lang,progress}){return h(Link,{to:"craft/"+r.id,className:"card"},h(Artwork,{r}),h("div",{className:"info"},h("span",{className:"tag"},r.engineOnly?tr(lang,"형태 연구","Shape study"):r.status==="published"?tr(lang,"정식 작품","Released"):tr(lang,"개발 체험 · 실물 검증 전","Trial · physical test pending")),h("h3",null,name(r,lang)),h("div",{className:"sub"},h("span",null,progress?.completed?tr(lang,"완성","Completed"):tr(lang,"난이도 ","Level ")+r.level),h("span",null,models[r.id]?.steps,tr(lang,"단계"," steps")))))}
function Cards({items,lang,progress}){return h("div",{className:"cards"},items.map(r=>h(Card,{key:r.id,r,lang,progress:progress[r.id]})))}
function CategoryGrid({lang}){return h("div",{className:"category-grid"},foldCategories.map(c=>h(Link,{key:c.id,to:"origami/"+c.id,className:"category"},h("div",{className:"art category-symbol","aria-hidden":true},icons[c.id]||"◇"),h("div",null,h("strong",null,name(c,lang)),h("small",null,worksIn(c.id).length,tr(lang,"개 개발 작품"," works"))))))}
function Home({lang,progress}){const r=byId("parallel-dart"),img=thumbnail(r.id);return h(React.Fragment,null,h("section",{className:"hero"},h("div",{className:"hero-copy"},h("span",{className:"eyebrow"},tr(lang,"첫 번째 컬렉션 · 종이접기","FIRST COLLECTION · ORIGAMI")),h("h1",null,tr(lang,"만들고 싶은 작품, 누구나 만들 수 있게.","Remarkable crafts, within everyone’s reach.")),h("p",null,tr(lang,"보고, 따라 접고, 다음 단계로.","Watch, fold, and move on.")),h(Link,{to:"category/origami",className:"primary"},tr(lang,"종이접기 시작","Explore origami")," →")),h("div",{className:"hero-art"},h("img",{src:asset(img),alt:name(r,lang),width:480,height:310}))),h(Section,{title:tr(lang,"종이접기 분류","Origami categories")},h(CategoryGrid,{lang})),h(Section,{title:tr(lang,"개발 작품","Developed works")},h(Cards,{items:origami,lang,progress})))}
function Browse({lang,progress}){const [query,setQuery]=useState("");const [level,setLevel]=useState("all");let found=origami.filter(r=>(level==="all"||String(r.level)===level)&&[r.ko,r.en,name(byGroup(groupOf(r)),lang)].some(v=>v.toLowerCase().includes(query.toLowerCase().trim())));return h(React.Fragment,null,h("h1",null,tr(lang,"전체 공작","Explore")),h("div",{className:"filters"},h("input",{className:"search",type:"search",value:query,onChange:e=>setQuery(e.target.value),placeholder:tr(lang,"작품 검색","Search works"),"aria-label":tr(lang,"작품 검색","Search works")}),h("select",{className:"control",value:level,onChange:e=>setLevel(e.target.value),"aria-label":tr(lang,"난이도","Difficulty")},h("option",{value:"all"},tr(lang,"모든 난이도","All levels")),...[1,2,3,4,5].map(n=>h("option",{key:n,value:n},n)))),h(Section,{title:tr(lang,"종이접기","Origami")},h(CategoryGrid,{lang})),h(Section,{title:tr(lang,"작품 목록","Works")},found.length?h(Cards,{items:found,lang,progress}):h(Empty,null,tr(lang,"검색 결과가 없어요.","No results."))),h(Section,{title:tr(lang,"다른 공작 분야 · 개발 예정","Other crafts · planned")},h("div",{className:"category-grid"},categories.filter(c=>c.id!=="origami").map(c=>h("div",{className:"category",key:c.id},h("div",{className:"art category-symbol"},"◇"),h("div",null,h("strong",null,name(c,lang)),h("small",null,tr(lang,"개발 예정","Planned"))))))))}
function Origami({lang}){return h(React.Fragment,null,h(Back,{to:"browse"},tr(lang,"전체 공작","Explore")),h("h1",null,tr(lang,"종이접기","Origami")),h(Section,{title:tr(lang,"분류","Categories")},h(CategoryGrid,{lang})),h(Link,{to:"origami-plan",className:"textlink"},tr(lang,"개발 계획","Research plan")," →"))}
const benchmarks={"boats":{"base":"전통 종이배","metrics":["부유 시간","최대 적재량","전복 횟수"],"goal":"입체 선체의 안정성과 접기 수를 함께 최적화"},"planes":{"base":"전통 다트형 비행기","metrics":["비행거리 중앙값","체공시간 중앙값","옆으로 벗어난 거리"],"goal":"종이 한 장·무접착, 안정적인 몸체와 조절 가능한 날개 각도"},"tops":{"base":"시판 도서의 일반적인 조립 팽이 유형 (특정 작가 모델은 사용 허가 후 시험)","metrics":["회전 시간 중앙값","중심 이동 거리","조립 풀림 횟수"],"goal":"대칭 무게 배분과 축 중심 정렬, 분리되지 않는 결합 구조"},"minicars":{"base":"일반 손가락 튕김 방식 종이 경주차","metrics":["주행거리 중앙값","직진 편차","반복 사용 후 구조 풀림"],"goal":"평평한 바닥과 강한 앞부분·차체 잠금, 독립적인 합체 인터페이스"},"flowers":{"base":"전통 입체 튤립 및 백합","metrics":["형태 인지","꽃잎·줄기 결합 유지","조형 평가"],"goal":"종이 자체의 꽃잎 곡면과 견고한 줄기·잎 결합"},"toys":{"base":"전통 딱지·뛰는 개구리","metrics":["목표 동작 성공률","반복 작동 수명"],"goal":"잠금·탄성·조작 편의성 개선"}};
function Benchmark({id,lang}){const b=benchmarks[id];return b?h(Section,{title:tr(lang,"작품 비교 기준","Comparison criteria")},h("div",{className:"empty"},h("strong",null,b.base),h("p",null,b.metrics.join(" · ")),h("p",{className:"muted"},b.goal),h("span",{className:"tag"},tr(lang,"실물 비교 시험 전","Physical comparison pending")))):null}
function Group({id,lang,progress}){let c=byGroup(id);if(!c)return h(Origami,{lang});let items=worksIn(id);return h(React.Fragment,null,h(Back,{to:"category/origami"},tr(lang,"종이접기","Origami")),h("h1",null,name(c,lang)),h(Section,{title:tr(lang,"개발 작품","Developed works")},items.length?h(Cards,{items,lang,progress}):h(Empty,null,tr(lang,"실제 기능을 갖춘 작품을 개발 중입니다.","Functional works are in development."))),h(Benchmark,{id,lang}),h(Link,{to:"fold-plan/"+id,className:"textlink"},tr(lang,"개발 예정 작품","Planned works")," (",foldResearch.filter(r=>r.group===id).length,") →"))}
function Plan({id,lang}){let c=byGroup(id),items=foldResearch.filter(r=>r.group===id).sort((a,b)=>a.priority-b.priority);return h(React.Fragment,null,h(Back,{to:id?"origami/"+id:"category/origami"},id?name(c,lang):tr(lang,"종이접기","Origami")),h("h1",null,c?name(c,lang)+" · "+tr(lang,"개발 계획","Plan"):tr(lang,"종이접기 개발 계획","Origami plan")),h("p",{className:"muted"},tr(lang,"연구 소재이며 완성된 레시피는 아닙니다.","Research subjects, not finished recipes.")),c?h("div",{className:"settings"},items.map(r=>h("div",{className:"line",key:r.id},h("strong",null,r.subject),h("span",{className:"tag"},tr(lang,"연구 예정","Planned"))))):h("div",{className:"category-grid section"},foldCategories.map(q=>h(Link,{key:q.id,to:"fold-plan/"+q.id,className:"category"},h("div",{className:"art category-symbol"},icons[q.id]||"◇"),h("div",null,h("strong",null,name(q,lang)),h("small",null,foldResearch.filter(r=>r.group===q.id).length))))))}
function Scene({model,step,animated=false}){const baseCamera=model.stepCameras?.[step]||model.camera;const [phase,setPhase]=useState(animated?0:1),[camera,setCamera]=useState(baseCamera),drag=useRef(null),[once,setOnce]=useState(0);useEffect(()=>{setCamera(baseCamera)},[model,step]);useEffect(()=>{if(!animated){setPhase(1);return}const mq=matchMedia("(prefers-reduced-motion: reduce)");let frame,start=performance.now(),last=-100;const tick=now=>{if(now-last>32){last=now;let q=mq.matches&&!once?1:Math.max(0,Math.min(1,((now-start)%5700-850)/2350));if(mq.matches&&once&&now-start>=5700){setPhase(1);return}setPhase(q*q*(3-2*q))}frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[model,step,animated,once]);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));const move=(dx,dy)=>setCamera(c=>({az:clamp(c.az+dx*.003,baseCamera.az-.35,baseCamera.az+.35),el:clamp(c.el+dy*.003,baseCamera.el-.25,baseCamera.el+.25)}));const svg=model.scene(step,animated?phase:1,camera);return h("div",{className:"fold-stage",tabIndex:0,role:"img","aria-label":"Folded paper model",onPointerDown:e=>{if(!e.isPrimary)return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,dist:0}},onPointerMove:e=>{if(!drag.current)return;const d=drag.current,dx=e.clientX-d.x,dy=e.clientY-d.y;move(dx,dy);drag.current={x:e.clientX,y:e.clientY,dist:d.dist+Math.abs(dx)+Math.abs(dy)}},onPointerUp:()=>{if(drag.current?.dist<4&&animated&&matchMedia("(prefers-reduced-motion: reduce)").matches)setOnce(x=>x+1);drag.current=null},onPointerCancel:()=>{drag.current=null},onKeyDown:e=>{const d={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,15],ArrowDown:[0,-15]}[e.key];if(d){e.preventDefault();move(...d)}},dangerouslySetInnerHTML:{__html:svg}})}
function Detail({r,lang,progress,saved,toggle}){const m=models[r?.id];if(!r||!m)return h(Empty,null,tr(lang,"작품을 찾을 수 없어요.","Work not found."));let p=progress[r.id];return h(React.Fragment,null,h(Back,{to:r.category==="origami"&&!r.engineOnly?"origami/"+groupOf(r):"lab"},r.category==="origami"&&!r.engineOnly?name(byGroup(groupOf(r)),lang):tr(lang,"연구실","Lab")),h("div",{className:"detail"},h("div",null,h(Scene,{model:m,step:m.steps-1})),h("div",{className:"detail-copy"},h("span",{className:"tag"},r.engineOnly?tr(lang,"형태 연구 · 기능 미구현","Shape study"):tr(lang,"개발 체험 · 실물 검증 전","Development trial · untested")),h("h1",null,name(r,lang)),h("p",{className:"muted"},lang==="en"?r.goalEn:r.goalKo),h("div",{className:"facts"},h("div",null,h("span",null,tr(lang,"제작 단계","Steps")),h("strong",null,m.steps)),h("div",null,h("span",null,tr(lang,"준비물","Materials")),h("strong",null,(lang==="en"?r.materialsEn:r.materialsKo)||tr(lang,"A4 종이 한 장","One A4 sheet")))),r.functionNote?h("p",{className:"status-note"},lang==="en"?r.functionNoteEn||"Physical comparison pending":r.functionNote):null,h("div",{className:"detail-actions"},h(Link,{className:"primary",to:"make/"+r.id+(p&&!p.completed?"/resume":"")},p&&!p.completed?tr(lang,"이어서 만들기","Continue"):tr(lang,"만들기 시작","Start making")),h(Button,{className:"secondary",onClick:()=>toggle(r.id)},saved.includes(r.id)?tr(lang,"♥ 저장됨","♥ Saved"):tr(lang,"♡ 저장하기","♡ Save"))),r.print?h("a",{className:"secondary",href:r.print,target:"_blank",rel:"noopener"},tr(lang,"인쇄 도안","Print patterns")):null,h("p",{className:"muted"},tr(lang,"실물 제작과 기능 비교는 아직 검증 전입니다.","Physical function and comparison remain untested.")))))}
function Player({r,lang,resume,progress,save}){const m=models[r?.id];const [step,setStep]=useState(()=>resume?Math.min(m.steps-1,Math.max(0,progress[r.id]?.step||0)):0),[done,setDone]=useState(false);useEffect(()=>{save(r.id,{step,completed:done,updated:Date.now()})},[r.id,step,done]);return h("div",{className:"player"},h(Back,{to:"craft/"+r.id},name(r,lang)),h("div",{className:"section-head"},h("h1",null,name(r,lang)),h("strong",null,done?tr(lang,"완성","Done"):(step+1)+" / "+m.steps)),h("div",{className:"step-progress",role:"progressbar","aria-valuenow":step+1,"aria-valuemin":0,"aria-valuemax":m.steps},h("i",{style:{width:100*(step+1)/m.steps+"%"}})),h(Scene,{key:step,model:m,step,animated:!done}),h("p",{className:"muted",style:{textAlign:"center",fontSize:11,margin:"0"}},"v0.37 · 공작 엔진"),h("p",{className:"muted step-caption"},done?tr(lang,"완성 형태를 비교해 보세요.","Compare your completed work."):m.labels[step]?.[lang==="en"?1:0]),h("div",{className:"player-controls"},h(Button,{className:"secondary",disabled:step===0&&!done,onClick:()=>{if(done)setDone(false);else setStep(s=>s-1)}},tr(lang,"이전","Previous")),h(Button,{className:"primary",onClick:()=>{if(done)go("craft/"+r.id);else if(step===m.steps-1)setDone(true);else setStep(s=>s+1)}},done?tr(lang,"작품으로","Back to work"):step===m.steps-1?tr(lang,"완료","Finish"):tr(lang,"다음 단계","Next step"))))}
function My({lang,progress,saved}){const all=recipes.filter(r=>models[r.id]);return h(React.Fragment,null,h("h1",null,tr(lang,"내 작품","My crafts")),...[[tr(lang,"만드는 중","In progress"),all.filter(r=>progress[r.id]&&!progress[r.id].completed)],[tr(lang,"완성한 작품","Completed"),all.filter(r=>progress[r.id]?.completed)],[tr(lang,"저장한 작품","Saved"),all.filter(r=>saved.includes(r.id))]].map(([title,items])=>h(Section,{key:title,title},items.length?h(Cards,{items,lang,progress}):h(Empty,null,tr(lang,"아직 작품이 없어요.","No works yet.")))))}
function Settings({lang,setLang}){return h(React.Fragment,null,h("h1",null,tr(lang,"설정","Settings")),h("div",{className:"settings"},h("div",{className:"line"},h("strong",null,tr(lang,"언어","Language")),h("select",{value:lang,onChange:e=>setLang(e.target.value),className:"control"},h("option",{value:"ko"},"한국어"),h("option",{value:"en"},"English"))),h("div",{className:"line"},h("strong",null,"Workshop"),h("span",null,"React SPA · v0.37")),h("div",{className:"line"},h(Link,{to:"lab",className:"textlink"},tr(lang,"공작 연구실","Research lab")))))}
function App(){const [parts,setParts]=useState(route),[lang,setLangState]=useState(()=>{try{return localStorage.getItem("workshop.lang")==="en"?"en":"ko"}catch{return "ko"}}),[progress,setProgress]=useState(()=>read("workshop.progress",{})),[saved,setSaved]=useState(()=>read("workshop.favorites",[]));const [page="home",id,mode]=parts;useEffect(()=>{const fn=()=>{setParts(route());window.scrollTo(0,0)};window.addEventListener("hashchange",fn);return()=>window.removeEventListener("hashchange",fn)},[]);const setLang=v=>{setLangState(v);try{localStorage.setItem("workshop.lang",v)}catch{}};useEffect(()=>{document.documentElement.lang=lang},[lang]);const save=(id,p)=>setProgress(old=>{const next={...old,[id]:p};write("workshop.progress",next);return next});const toggle=id=>setSaved(old=>{const next=old.includes(id)?old.filter(x=>x!==id):[...old,id];write("workshop.favorites",next);return next});const nav=[["home","⌂","홈","Home"],["browse","▦","전체 공작","Explore"],["my","♡","내 작품","My crafts"],["settings","⚙","설정","Settings"]];const active=["category","origami","craft","make","origami-plan","fold-plan","lab","editor"].includes(page)?"browse":page;const links=()=>nav.map(([p,s,k,e])=>h(Link,{key:p,to:p,"aria-current":active===p?"page":undefined},h("span",{className:"nav-symbol","aria-hidden":true},s),h("span",null,tr(lang,k,e))));let view;const shared={lang,progress};if(page==="make"&&models[id]&&byId(id))return h("main",{className:"player-shell"},h(Player,{key:id+"/"+mode,r:byId(id),resume:mode==="resume",...shared,save}));switch(page){case "browse":view=h(Browse,{...shared});break;case "category":view=id==="origami"?h(Origami,{lang}):h(Browse,{...shared});break;case "origami":view=h(Group,{id,...shared});break;case "origami-plan":case "fold-plan":view=h(Plan,{id,lang});break;case "craft":view=h(Detail,{key:id,r:byId(id),...shared,saved,toggle});break;case "my":view=h(My,{...shared,saved});break;case "settings":view=h(Settings,{lang,setLang});break;case "editor":view=h(Editor,{lang,Scene});break;case "lab":view=h(React.Fragment,null,h("h1",null,tr(lang,"공작 연구실","Studio lab")),h(Link,{to:"editor",className:"primary"},tr(lang,"작품 제작 에디터","Craft authoring editor")),h("p",{className:"muted"},tr(lang,"검증 전 연구 모형","Unverified research models")),h(Cards,{items:lab,...shared}));break;default:view=h(Home,{...shared})}const brand=()=>h(Link,{to:"home",className:"brand"},h("img",{className:"logo",src:"assets/workshop-icon.svg",alt:"",width:40,height:40}),tr(lang,"워크숍","Workshop"));return h(React.Fragment,null,h("div",{className:"layout"},h("aside",null,brand(),h("nav",{className:"nav","aria-label":"Main navigation"},links()),h("p",{className:"aside-note"},h(Link,{to:"lab",className:"textlink"},tr(lang,"공작 연구실","Studio lab")))),h("main",null,h("header",{className:"top"},brand(),h("span",{className:"eyebrow"},"THE WORKSHOP"),h("select",{value:lang,onChange:e=>setLang(e.target.value),"aria-label":"Language"},h("option",{value:"ko"},"한국어"),h("option",{value:"en"},"English"))),h("div",{key:page+"/"+(id||""),id:"content"},view),h("p",{className:"build-label"},"Workshop v0.37 · 양면 단색 · React · "+origami.length+tr(lang,"개 제작 체험"," trials")))),h("nav",{className:"bottom","aria-label":"Main navigation"},links()))}
class AppBoundary extends React.Component{constructor(p){super(p);this.state={error:null}}static getDerivedStateFromError(error){return {error}}render(){return this.state.error?h("main",null,h("h1",null,"앱 오류"),h("p",null,String(this.state.error.message)),h(Button,{onClick:()=>location.reload()},"다시 열기")):this.props.children}}
createRoot(document.getElementById("root")).render(h(AppBoundary,null,h(App)));
