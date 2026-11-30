# 종이접기 기법 검증

기존 공개 접기 기법을 먼저 이해하고 재현한다. 기존 워크숍 내부 엔진만 사용하며 학습 fixture는 작품 목록에 추가하지 않는다. 유료 API 및 PC Agent 의존 없음.

## 자료
- https://origami-resource-center.com/origami-basics/
- https://origamidiagrams.com/learn/
- https://origamidiagrams.com/learn/kite-base/
- https://www.origamiusa.org/diagrams/free
- https://papertori.com/

## 진행
1. 산/골 접기 및 펼치기, 연 기본형, 방석 접기, 문 접기 — 내부 fixture 구현 및 검증.
2. 안/밖 뒤집기, 주름, 눌러 접기, 물폭탄 기본형 — 기존 구현을 원본에 대조. 미검증.
3. 토끼귀, 꽃잎, 회전, 싱크, 사각/새/물고기/개구리/바람개비 기본형 — 미검증.
4. 전통 배, 비행기, 팽이, 상자, 점프 개구리 등 실용/놀이 작품 재현 및 실물 검증. 현대 작가의 작품은 학습용 분석 후 상업 이용 권리 별도 확인.

## 완료 기준
단계별 변, 꼭짓점, 층, 방향의 원본 대조 및 목표 좌표 검증. 면적, 연결, 표본 충돌, SVG 검사. 단계별 시각 비교와 실물 검증은 별도 필수. 인터넷 전체 조사 완료를 주장하지 않는다.

## 실행 결과
기존 배포 main.js 엔진을 JS isolate에서 실행. 전체 npm 테스트, 브라우저, 실물 미검증. 산 접기는 아래쪽 층 지정 없으면 층 순서 검사에 실패하여 stack:bottom 명시. 결과는 표본 기하 검증에 한정.

```json
[
  {
    "id": "reference-valley-crease",
    "steps": 2,
    "geometry": true,
    "contactFrames": 146,
    "crossings": 0,
    "layers": true,
    "targetChecks": 2,
    "renderFrames": 34
  },
  {
    "id": "reference-mountain-crease",
    "steps": 2,
    "geometry": true,
    "contactFrames": 146,
    "crossings": 0,
    "layers": true,
    "targetChecks": 2,
    "renderFrames": 34
  },
  {
    "id": "reference-kite-base",
    "steps": 4,
    "geometry": true,
    "contactFrames": 292,
    "crossings": 0,
    "layers": true,
    "targetChecks": 4,
    "renderFrames": 68
  },
  {
    "id": "reference-blintz-base",
    "steps": 4,
    "geometry": true,
    "contactFrames": 292,
    "crossings": 0,
    "layers": true,
    "targetChecks": 5,
    "renderFrames": 68
  },
  {
    "id": "reference-cupboard-base",
    "steps": 4,
    "geometry": true,
    "contactFrames": 292,
    "crossings": 0,
    "layers": true,
    "targetChecks": 5,
    "renderFrames": 68
  }
]
```

## 2차 — 주름 및 물폭탄 기본형
- 참고: https://origami.me/beginners-guide/ 및 https://origamidiagrams.com/learn/waterbomb-base/
- Z자 주름: 세 겹의 연결 및 끝 변 위치 검증.
- 물폭탄: 필수 세 접기 선을 실제 접었다 펴고 삼각형으로 모으는 일곱 단계. 참고 자료의 추가 수직 중간선은 생략(이 모델의 붕괴에는 불필요). 층 순서 오류 수정.
- 기존 pocket 예제는 실제 squash fold(한 플랩을 벌려 다른 형태로 평탄화)가 아니라 같은 물폭탄 모양으로 복귀하는 모델이므로 squash 검증 완료 아님. 뒤집어 접기는 실제 도해와 접는 준비 과정이 달라 검증 완료 아님.
- 전체 npm/실물/브라우저 검사 미수행.
```json
[
  {
    "id": "reference-pleat",
    "steps": 2,
    "checks": 3,
    "frames": 34,
    "contactFrames": 146,
    "crossings": 0,
    "layers": true
  },
  {
    "id": "reference-waterbomb-base",
    "steps": 7,
    "checks": 8,
    "frames": 119,
    "contactFrames": 583,
    "crossings": 0,
    "layers": true
  }
]
```

## 3차 — 안/밖 뒤집기
- 공개 참고: https://origamidiagrams.com/learn/inside-reverse-fold/ , https://origamidiagrams.com/learn/outside-reverse-fold/ , https://www.origami-instructions.com/origami-inside-and-outside-reverse-folds.html
- 기존 직사각형 4면 역접기 예제에 90° 두 겹 준비 접기 및 복원 추가. 끝점 좌표, 안/밖 층 배치, 준비 동작 복원 및 역접기 연속 분기 검증.
- 180° 완전 사전 접기는 층 순서 충돌이 발생하여 미해결. 90° 준비는 완전 사전 접기의 대체 완료로 판정하지 않는다. 기존 모델 전체 펼침 준비도 실제 손접기 방식과 차이가 있음.
- 눌러 접기는 새 평탄 형태 및 올바른 층 배치가 필요하므로 기존 물폭탄의 개폐를 눌러 접기로 인정하지 않는다. 이번에 구현하지 못함.
- 전체 npm/브라우저/실물 미검증.
```json
[
  {
    "id": "reference-inside-reverse",
    "steps": 5,
    "checks": 5,
    "frames": 85,
    "contactFrames": 257,
    "crossings": 0,
    "branchSamples": 127,
    "branchPassed": true,
    "layers": true
  },
  {
    "id": "reference-outside-reverse",
    "steps": 5,
    "checks": 5,
    "frames": 85,
    "contactFrames": 257,
    "crossings": 0,
    "branchSamples": 127,
    "branchPassed": true,
    "layers": true
  }
]
```

## 4차 — 사각 기본형
- 참고 https://origamidiagrams.com/learn/preliminary-base/ , https://www.origami-instructions.com/origami-square-base.html
- 네 접기 선 준비, 여덟 섹터 연동, 네 꼭짓점 일치, 1/4 크기의 정사각형 및 최종 네 겹 검사. 각 단계별 면적과 경계 보존 검사.
- 180° 역접기 준비 및 실제 눌러 접기는 미해결. 전체 npm 및 브라우저, 실물 미검증.
```json
{
  "steps": 9,
  "geometryFrames": 1161,
  "contacts": 729,
  "crossings": 0,
  "layerDepth": 4,
  "targetChecks": 12,
  "renderFrames": 153
}
```

## 5차 — 삼각형 플랩 눌러 접기
- 참고 https://origamiok.com/squash-fold/ (첫 예제) 및 https://origami-resource-center.com/squash-fold/
- 실제 삼각형을 두 번 접고 위쪽 두 겹을 세워 벌린 뒤 새 정사각형을 형성하는 방식. 고정 삼각형 유지, 자유 꼭짓점 일치 및 중간 벌어짐 확인. 기존 6면 물폭탄 개폐와 구분.
- 여섯 섹터 중 움직이는 네 섹터의 정확한 연결 기구. 층 순서 수정. 두 번째 플랩을 뒤집어 눌러 접는 전체 사각 기본형 대체 경로, 다른 형태의 눌러 접기, 꽃잎 접기 및 실물/브라우저/전체 npm 테스트는 미완료.
```json
{
  "steps": 4,
  "geometryFrames": 516,
  "contacts": 328,
  "crossings": 0,
  "targetChecks": 10,
  "renderFrames": 68
}
```

## 6차 — 꽃잎 접기와 새 기본형
- 참고 https://origamidiagrams.com/learn/petal-fold/ 및 https://origamidiagrams.com/learn/bird-base/
- 사각 기본형에서 24개 섹터를 유지하며 6개 섹터씩 연동. 한쪽과 반대쪽 꽃잎 접기, 준비 접기 선 및 목표 끝점 및 폭 검사.
- 실제 종이의 탄성/두께, 손으로 돌려 보는 동작, 브라우저/실물/전체 npm 미검증.
```json
[
  {
    "id": "reference-petal-fold",
    "steps": 16,
    "geometryFrames": 2064,
    "contactFrames": 1312,
    "crossings": 0,
    "layers": true,
    "targetChecks": 7,
    "renderFrames": 272
  },
  {
    "id": "reference-bird-base",
    "steps": 21,
    "geometryFrames": 2709,
    "contactFrames": 1749,
    "crossings": 0,
    "layers": true,
    "targetChecks": 8,
    "renderFrames": 357
  }
]
```

## 7차 — 접기 전 내부 선 노출 수정
- 사용자 지적: 종이를 접기 전에도 내부 분할선이 줄무늬처럼 보임. 기하 엔진의 내부 메쉬와 실제 접기 선을 구분.
- 같은 종이의 UV 경계 공유 여부로 외곽/내부를 판단하고, 실제로 각도가 변한 경계만 접기 선으로 표시. 지난 단계에서 생성된 접기 선을 물질 좌표로 저장해 펼쳐도 유지. 현재 단계 시작에는 미래 접기 선을 표시하지 않음.
- 13개 학습 기법의 초기 내부 선 0, 첫 접기 활성 선, 펼친 단계의 이전 접기 선 유지 및 SVG 프레임 생성 검사. 실제 브라우저/실물 및 다른 렌더러(레거시 전용)는 미검증.
```json
[
  {
    "id": "reference-valley-crease",
    "frames": 34,
    "initialBoundary": 4,
    "initialCreases": 0,
    "activeFold": 2,
    "unfoldedCreaseSegments": 2
  },
  {
    "id": "reference-mountain-crease",
    "frames": 34,
    "initialBoundary": 4,
    "initialCreases": 0,
    "activeFold": 2,
    "unfoldedCreaseSegments": 2
  },
  {
    "id": "reference-kite-base",
    "frames": 68,
    "initialBoundary": 4,
    "initialCreases": 0,
    "activeFold": 2,
    "unfoldedCreaseSegments": 2
  },
  {
    "id": "reference-blintz-base",
    "frames": 68,
    "initialBoundary": 4,
    "initialCreases": 0,
    "activeFold": 2,
    "unfoldedCreaseSegments": null
  },
  {
    "id": "reference-cupboard-base",
    "frames": 68,
    "initialBoundary": 4,
    "initialCreases": 0,
    "activeFold": 2,
    "unfoldedCreaseSegments": 2
  },
  {
    "id": "reference-pleat",
    "frames": 34,
    "initialBoundary": 4,
    "initialCreases": 0,
    "activeFold": 2,
    "unfoldedCreaseSegments": null
  },
  {
    "id": "reference-waterbomb-base",
    "frames": 119,
    "initialBoundary": 6,
    "initialCreases": 0,
    "activeFold": 4,
    "unfoldedCreaseSegments": 4
  },
  {
    "id": "reference-inside-reverse",
    "frames": 85,
    "initialBoundary": 8,
    "initialCreases": 0,
    "activeFold": 4,
    "unfoldedCreaseSegments": null
  },
  {
    "id": "reference-outside-reverse",
    "frames": 85,
    "initialBoundary": 8,
    "initialCreases": 0,
    "activeFold": 4,
    "unfoldedCreaseSegments": null
  },
  {
    "id": "reference-square-base",
    "frames": 153,
    "initialBoundary": 8,
    "initialCreases": 0,
    "activeFold": 4,
    "unfoldedCreaseSegments": 4
  },
  {
    "id": "reference-squash-fold",
    "frames": 68,
    "initialBoundary": 6,
    "initialCreases": 0,
    "activeFold": 4,
    "unfoldedCreaseSegments": null
  },
  {
    "id": "reference-petal-fold",
    "frames": 272,
    "initialBoundary": 8,
    "initialCreases": 0,
    "activeFold": 8,
    "unfoldedCreaseSegments": 8
  },
  {
    "id": "reference-bird-base",
    "frames": 357,
    "initialBoundary": 8,
    "initialCreases": 0,
    "activeFold": 8,
    "unfoldedCreaseSegments": 8
  }
]
```

## 8차 — 종이학 준비
- 실제 공개 접기 순서: https://orikatado.com/crane/ (15~19단계), https://origamipenguin.com/crane-tutorial (17~19단계).
- 새 기본형에서 양쪽 면의 네 아래 변을 각각 중앙으로 좁힘. 연결된 면을 함께 이동, 접기 선은 실제 동작에서 생성. 목표 변/꼭짓점 및 층 순서 검사.
- 목·꼬리의 안쪽 뒤집어 접기, 머리와 날개는 미구현. 정식 작품 아님. 실제 브라우저 및 실물/전체 npm 미검증.
```json
{
  "steps": 25,
  "newSteps": 4,
  "geometryFrames": 3225,
  "contactFrames": 2041,
  "crossings": 0,
  "targetChecks": 14,
  "renderFrames": 425
}
```
