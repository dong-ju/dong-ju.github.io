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
