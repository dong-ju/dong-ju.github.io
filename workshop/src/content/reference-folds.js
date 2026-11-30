import {reverseRecipes} from "./reverse-recipes.js";
import {pocketRegions,pocketCommand,preliminaryRegions,preliminaryCommand,petalRegions,petalCommand} from "../engine/pocket-mechanism.js";
// Traditional folding techniques. Internal fixtures only.
const material={front:"#719DA5",back:"#F2E5C9",widthMm:150,heightMm:150,thicknessMm:.1,thicknessAssumed:true};
const sheet={material,regions:[{tags:{},vertices:[[-1,0,0],[0,0,1],[1,0,0],[0,0,-1]]}]};
const square={material,regions:[{tags:{},vertices:[[-1,0,-1],[-1,0,1],[1,0,1],[1,0,-1]]}]};
const action=(normal,offset,axis,degrees,extra={})=>({select:{},plane:{normal,offset},axis,degrees,reverseOrder:true,...extra});
const step=(kind,actions)=>({kind,ko:kind,en:kind,actions});
const axis=[[0,0,-1],[0,0,1]],k=Math.SQRT2-1;
const crease=(degrees)=>[step("crease",[action([1,0,0],0,axis,degrees,{tag:{creaseRight:true},stack:degrees<0?"bottom":"top"})]),step("unfold",[{select:{creaseRight:true},axis,degrees:-degrees,reverseOrder:true}])];
const valley={id:"reference-valley-crease",sheets:[sheet],steps:crease(180)};
const mountain={id:"reference-mountain-crease",sheets:[sheet],steps:crease(-180)};
const kite={id:"reference-kite-base",sheets:[sheet],steps:[...crease(180),...[-1,1].map(q=>step("align-edge",[action([q,0,k],k,[[0,0,1],[q*k,0,0]],-q*180,{tag:{kiteSide:q}})]))]};
const blintz={id:"reference-blintz-base",sheets:[sheet],steps:[[-1,0],[1,0],[0,-1],[0,1]].map(([x,z])=>step("corner-to-center",[action([x,0,z],.5,[[.5*x+z,0,.5*z-x],[.5*x-z,0,.5*z+x]],180,{tag:{corner:x+","+z}})]))};
const cupboard={id:"reference-cupboard-base",sheets:[square],steps:[...crease(180),...[-1,1].map(q=>step("edge-to-center",[action([q,0,0],.5,[[q*.5,0,-1],[q*.5,0,1]],q*180,{tag:{door:q}})]))]};
const referenceFolds=[valley,mountain,kite,blintz,cupboard];
const near=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<1e-7;
function verifyReferenceFold(r,c,check){
const last=c.sample(r.steps.length-1,1),points=last.flatMap(f=>f.v);
if(r===valley||r===mountain){check(c.sample(0,.5).filter(f=>f.tags.creaseRight).flatMap(f=>f.v).some(v=>(r===valley?v[1]:-v[1])>.9),"direction");check(last.every(f=>f.vertices.every(v=>near(v.p,v.uv))),"unfold restores material");}
else if(r===kite){for(const q of [-1,1])check(last.filter(f=>f.tags.kiteSide===q).flatMap(f=>f.v).some(v=>near(v,[0,0,-k])),"side tip reaches center");check(Math.abs(Math.max(...points.map(v=>v[0]))-(1-k))<1e-7,"width");check(Math.abs(Math.min(...points.map(v=>v[0]))+(1-k))<1e-7,"symmetry");}
else if(r===blintz){for(const key of ["-1,0","1,0","0,-1","0,1"])check(last.filter(f=>f.tags.corner===key).flatMap(f=>f.v).some(v=>near(v,[0,0,0])),"corner reaches center");check(points.every(v=>Math.abs(v[0])<=.5000001&&Math.abs(v[2])<=.5000001),"square footprint");}
else if(r===cupboard){for(const q of [-1,1])for(const z of [-1,1])check(last.filter(f=>f.tags.door===q).flatMap(f=>f.v).some(v=>near(v,[0,0,z])),"edge reaches center");check(points.every(v=>Math.abs(v[0])<=.5000001),"width");}}

const referenceFoldLabels=[[["오른쪽을 위로 접기","Fold right half up"],["펼치기","Unfold"]],[["오른쪽을 아래로 접기","Fold right half underneath"],["펼치기","Unfold"]],[["반 접기","Fold in half"],["펼치기","Unfold"],["왼쪽 변을 가운데로","Align left edge"],["오른쪽 변을 가운데로","Align right edge"]],[["왼쪽 꼭짓점 접기","Fold left corner"],["오른쪽 꼭짓점 접기","Fold right corner"],["위쪽 꼭짓점 접기","Fold top corner"],["아래쪽 꼭짓점 접기","Fold bottom corner"]],[["반 접기","Fold in half"],["펼치기","Unfold"],["왼쪽 변을 가운데로","Fold left edge to center"],["오른쪽 변을 가운데로","Fold right edge to center"]]];
const referenceFoldCatalog=[
  {
    "id": "reference-valley-crease",
    "category": "origami",
    "group": "geometry",
    "ko": "골 접기",
    "en": "Valley fold",
    "level": 1,
    "status": "trial",
    "engineOnly": true,
    "featured": false,
    "steps": 2,
    "goalKo": "종이의 오른쪽 절반을 위로 접었다가 펼칩니다.",
    "goalEn": "Fold the right half up and unfold.",
    "materialsKo": "15×15cm 양면 단색 색종이 한 장",
    "materialsEn": "One 15 cm square sheet",
    "quality": "geometry-tested",
    "physical": "not-tested",
    "rights": "traditional-technique",
    "functionStatus": "engine-test"
  },
  {
    "id": "reference-mountain-crease",
    "category": "origami",
    "group": "geometry",
    "ko": "산 접기",
    "en": "Mountain fold",
    "level": 1,
    "status": "trial",
    "engineOnly": true,
    "featured": false,
    "steps": 2,
    "goalKo": "종이의 오른쪽 절반을 아래로 접었다가 펼칩니다.",
    "goalEn": "Fold the right half underneath and unfold.",
    "materialsKo": "15×15cm 양면 단색 색종이 한 장",
    "materialsEn": "One 15 cm square sheet",
    "quality": "geometry-tested",
    "physical": "not-tested",
    "rights": "traditional-technique",
    "functionStatus": "engine-test"
  },
  {
    "id": "reference-kite-base",
    "category": "origami",
    "group": "geometry",
    "ko": "연 기본형",
    "en": "Kite base",
    "level": 1,
    "status": "trial",
    "engineOnly": true,
    "featured": false,
    "steps": 4,
    "goalKo": "두 변을 가운데 접기 선에 맞춥니다.",
    "goalEn": "Align two edges with the center crease.",
    "materialsKo": "15×15cm 양면 단색 색종이 한 장",
    "materialsEn": "One 15 cm square sheet",
    "quality": "geometry-tested",
    "physical": "not-tested",
    "rights": "traditional-technique",
    "functionStatus": "engine-test"
  },
  {
    "id": "reference-blintz-base",
    "category": "origami",
    "group": "geometry",
    "ko": "방석 접기",
    "en": "Blintz base",
    "level": 1,
    "status": "trial",
    "engineOnly": true,
    "featured": false,
    "steps": 4,
    "goalKo": "네 꼭짓점을 종이의 중심에 맞춥니다.",
    "goalEn": "Bring four corners to the center.",
    "materialsKo": "15×15cm 양면 단색 색종이 한 장",
    "materialsEn": "One 15 cm square sheet",
    "quality": "geometry-tested",
    "physical": "not-tested",
    "rights": "traditional-technique",
    "functionStatus": "engine-test"
  },
  {
    "id": "reference-cupboard-base",
    "category": "origami",
    "group": "geometry",
    "ko": "문 접기",
    "en": "Cupboard base",
    "level": 1,
    "status": "trial",
    "engineOnly": true,
    "featured": false,
    "steps": 4,
    "goalKo": "양쪽 변을 가운데에 맞춥니다.",
    "goalEn": "Bring opposite edges to the center.",
    "materialsKo": "15×15cm 양면 단색 색종이 한 장",
    "materialsEn": "One 15 cm square sheet",
    "quality": "geometry-tested",
    "physical": "not-tested",
    "rights": "traditional-technique",
    "functionStatus": "engine-test"
  }
];
const referenceFoldModels=referenceFolds.map((r,i)=>({...r,steps:r.steps.map((s,j)=>({...s,ko:referenceFoldLabels[i][j][0],en:referenceFoldLabels[i][j][1]}))}));
// Traditional pleat and waterbomb preparation, based on published fold diagrams.
const complexMaterial={front:"#659985",back:"#F5E6CD",widthMm:150,heightMm:150,thicknessMm:.1,thicknessAssumed:true};
const complexStep=(kind,ko,en,actions)=>({kind,ko,en,actions});
const precrease=(id,n,axis,d,stack,ko,en)=>[complexStep("precrease",ko,en,[{select:{},plane:{normal:n,offset:0},axis,degrees:d,reverseOrder:true,stack,tag:{[id]:true}}]),complexStep("unfold","다시 펼치기","Unfold",[{select:{[id]:true},axis,degrees:-d,reverseOrder:true}])];
const pleat={id:"reference-pleat",sheets:[{material:complexMaterial,regions:[{tags:{},vertices:[[-1,0,-1],[-1,0,1],[1,0,1],[1,0,-1]]}]}],steps:[complexStep("valley","오른쪽 3분의 2를 왼쪽으로 접기","Fold right two thirds left",[{select:{},plane:{normal:[1,0,0],offset:-1/3},axis:[[-1/3,0,-1],[-1/3,0,1]],degrees:180,reverseOrder:true,stack:"top",tag:{folded:true}}]),complexStep("mountain","접힌 끝부분을 오른쪽으로 되접기","Fold the end back right",[{select:{folded:true},plane:{normal:[-1,0,0],offset:1},axis:[[-1,0,-1],[-1,0,1]],degrees:-180,reverseOrder:true,stack:"top",tag:{tip:true}}])]};
const waterbomb={id:"reference-waterbomb-base",sheets:[{material:complexMaterial,regions:pocketRegions()}],steps:[...precrease("diagA",[1,0,-1],[[-1,0,-1],[1,0,1]],180,"top","첫 번째 대각선 접기","Fold first diagonal"),...precrease("diagB",[1,0,1],[[-1,0,1],[1,0,-1]],-180,"top","두 번째 대각선 접기","Fold second diagonal"),...precrease("mid",[0,0,1],[[-1,0,0],[1,0,0]],180,"bottom","가운데를 반대 방향으로 접기","Fold midline in opposite direction"),{...pocketCommand({from:0,to:1,size:1}),ko:"양쪽을 안으로 모아 삼각형 만들기",en:"Collapse the sides inward into a triangle"}]};
const complexReferenceFolds=[pleat,waterbomb];
function verifyComplexReference(r,c,check){const f=c.sample(r.steps.length-1,1);const near=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))<1e-7;if(r.id===pleat.id){check(f.length===3,"three connected layers");check(f.every(q=>q.v.every(v=>v[0]>=-1.0000001&&v[0]<=-1/3+1e-7)),"one-third footprint");check(f.find(q=>q.tags.tip).v.some(v=>near(v,[-1/3,0,1])),"free edge returns to first crease");}else{check(f.every(q=>q.v.every(v=>Math.abs(v[2])<1e-7)),"flat triangle");for(const p of [[0,0,0],[-1,1,0],[1,1,0]])check(f.some(q=>q.v.some(v=>near(v,p))),"triangle landmark");check(f.length===6,"six connected sectors");for(const i of [1,3,5])check(c.sample(i,1).every(q=>q.vertices.every(v=>near(v.p,v.uv))),"precrease unfold restores square");}}

referenceFoldModels.push(...complexReferenceFolds);
referenceFoldCatalog.push(...[{"id":"reference-pleat","category":"origami","group":"geometry","ko":"주름 접기 (Z자)","en":"Pleat fold","level":2,"status":"trial","engineOnly":true,"featured":false,"steps":2,"goalKo":"한 방향으로 접고 반대 방향으로 되접어 세 겹의 주름을 만듭니다.","goalEn":"Fold and reverse direction into three connected layers.","materialsKo":"15×15cm 양면 단색 색종이 한 장","materialsEn":"One 15 cm square sheet","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"},{"id":"reference-waterbomb-base","category":"origami","group":"geometry","ko":"물폭탄 기본형","en":"Waterbomb base","level":2,"status":"trial","engineOnly":true,"featured":false,"steps":7,"goalKo":"대각선 두 줄과 가운데 접기 선을 만든 뒤 삼각 기본형으로 모읍니다.","goalEn":"Precrease both diagonals and one midline, then collapse to a triangle.","materialsKo":"15×15cm 양면 단색 색종이 한 장","materialsEn":"One 15 cm square sheet","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"}]);
// Reverse-fold practice: a 90-degree preparatory bend, not a fully flattened precrease.
function referenceReverse(r){const mode=r.steps[2].mode,axis=[[0,0,0],[0,1,r.steps[2].creaseSlope]];
const bend=(d,ko,en)=>({kind:"tip-precrease",ko,en,actions:[{select:{part:"tip"},axis,degrees:d,reverseOrder:true,stack:"top",rotateStackNormal:true}]});
return {...r,id:"reference-"+mode+"-reverse",steps:[r.steps[0],bend(90,"두 겹의 끝부분을 접어 방향 잡기","Bend both tip layers to set the crease direction"),bend(-90,"끝부분을 되돌리기","Return the tip"),{...r.steps[1],ko:"가운데를 벌려 접을 공간 만들기",en:"Open the center to prepare the reverse"},{...r.steps[2],ko:mode==="inside"?"끝부분을 두 겹 사이로 밀어 넣기":"끝부분을 두 겹 바깥으로 감싸기",en:mode==="inside"?"Reverse the tip between the layers":"Reverse the tip around the exterior"}]};}
const reverseReferenceFolds=reverseRecipes.map(referenceReverse);
function verifyReverseReference(r,c,check){const mode=r.steps[4].mode;const final=c.sample(4,1),tips=final.filter(q=>q.tags.part==="tip"),body=final.filter(q=>q.tags.part==="body"),near=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<1e-7;
const tipTarget=[0,mode==="inside"?1.5:-1.5,0];check(tips.length===2&&body.length===2,"four continuous faces");for(const t of tips)check(t.v.some(v=>near(v,tipTarget)),"both center tip vertices reach target");
const tr=tips.map(q=>q.layer),br=body.map(q=>q.layer);
check(mode==="inside"?Math.min(...tr)>Math.min(...br)&&Math.max(...tr)<Math.max(...br):Math.min(...br)>Math.min(...tr)&&Math.max(...br)<Math.max(...tr),"inside/outside layer order");
const a=c.sample(0,1),b=c.sample(2,1);check(a.every(q=>b.some(p=>p.tags.side===q.tags.side&&p.tags.part===q.tags.part&&q.vertices.every(v=>p.vertices.some(w=>near(w.uv,v.uv)&&near(w.p,v.p))))),"preparation returns to folded packet");
}

referenceFoldModels.push(...reverseReferenceFolds);
referenceFoldCatalog.push(...[{"id":"reference-inside-reverse","category":"origami","group":"geometry","ko":"안쪽 뒤집어 접기","en":"Inside reverse fold","level":2,"status":"trial","engineOnly":true,"featured":false,"steps":5,"goalKo":"끝을 두 겹 사이에 넣어 접습니다. 90° 준비 동작 연구이며 완전한 눌러 접기 선 만들기는 미검증입니다.","goalEn":"Reverse tip inside. 90-degree preparation; fully flattened precrease not verified.","materialsKo":"양면 단색 직사각형 종이 1장 (2:3)","materialsEn":"One two-color rectangular sheet (2:3)","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"},{"id":"reference-outside-reverse","category":"origami","group":"geometry","ko":"바깥쪽 뒤집어 접기","en":"Outside reverse fold","level":2,"status":"trial","engineOnly":true,"featured":false,"steps":5,"goalKo":"끝을 바깥쪽으로 감싸 접습니다. 90° 준비 동작 연구이며 완전한 눌러 접기 선 만들기는 미검증입니다.","goalEn":"Reverse tip outside. 90-degree preparation; fully flattened precrease not verified.","materialsKo":"양면 단색 직사각형 종이 1장 (2:3)","materialsEn":"One two-color rectangular sheet (2:3)","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"}]);

// The traditional square base uses all four crease lines.
const squareBase={id:"reference-square-base",sheets:[{material:complexMaterial,regions:preliminaryRegions()}],steps:[
...precrease("sqDiagA",[1,0,-1],[[-1,0,-1],[1,0,1]],180,"top","첫 번째 대각선 접기","Valley fold first diagonal"),
...precrease("sqDiagB",[1,0,1],[[-1,0,1],[1,0,-1]],-180,"top","두 번째 대각선 접기","Valley fold second diagonal"),
...precrease("sqMidA",[0,0,1],[[-1,0,0],[1,0,0]],180,"bottom","가운데를 반대 방향으로 접기","Mountain fold first midline"),
...precrease("sqMidB",[1,0,0],[[0,0,-1],[0,0,1]],-180,"bottom","나머지 가운데도 반대 방향으로 접기","Mountain fold second midline"),
{...preliminaryCommand(),ko:"네 꼭짓점을 모아 작은 정사각형 만들기",en:"Collapse all four corners into a square"}]};
function verifySquareBase(r,c,check){const f=c.sample(8,1),near=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<1e-7;check(f.length===8,"eight intact sectors");check(f.every(q=>q.v.every(v=>Math.abs(v[2])<1e-7)),"flat final packet");for(const u of [[1,0,1],[-1,0,1],[-1,0,-1],[1,0,-1]]){const v=f.flatMap(q=>q.vertices).filter(v=>near(v.uv,u));check(v.length>0&&v.every(w=>near(w.p,[0,Math.SQRT2,0])),"original corner reaches common open tip");}for(const i of [1,3,5,7])check(c.sample(i,1).every(q=>q.vertices.every(v=>near(v.p,v.uv))),"unfold restores square");const mid=f.flatMap(q=>q.v);for(const u of [[Math.SQRT1_2,Math.SQRT1_2,0],[-Math.SQRT1_2,Math.SQRT1_2,0]])check(mid.some(v=>near(v,u)),"square side landmark");}

referenceFoldModels.push(squareBase);
referenceFoldCatalog.push({"id":"reference-square-base","category":"origami","group":"geometry","ko":"사각 기본형","en":"Preliminary square base","level":2,"status":"trial","engineOnly":true,"featured":false,"steps":9,"goalKo":"대각선 두 줄과 가운데 두 줄을 접었다 펼친 뒤 네 꼭짓점을 모아 작은 정사각형을 만듭니다.","goalEn":"Precrease both diagonals and both midlines, then bring the four corners together.","materialsKo":"15×15cm 양면 단색 색종이 한 장","materialsEn":"One 15 cm square sheet","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"});

// Traditional triangular-flap squash (first half of alternate square-base method).
const squashO=[0,0,0],squashA=[1,0,0],squashL=[-1,0,0];
const squashRegion=(tags,vertices)=>({tags,vertices});
const squashRegions=[1,-1].flatMap((q,i)=>{const D=[0,0,q],M=[.5,0,q*.5],f=v=>q===1?v:[...v].reverse();return [squashRegion({side:"fixed",q},f([squashO,squashL,D])),squashRegion({side:"moving",q,panel:i*2},f([squashO,M,squashA])),squashRegion({side:"moving",q,panel:i*2+1},f([squashO,D,M]))]});
const squashAct=(select,axis,degrees,stack="top",extra={})=>({select,axis,degrees,stack,reverseOrder:true,...extra});
const squashFold={id:"reference-squash-fold",sheets:[{material:{front:"#659985",back:"#F5E6CD",widthMm:150,heightMm:150,thicknessMm:.1,thicknessAssumed:true},regions:squashRegions}],steps:[
{kind:"triangle",ko:"대각선으로 반 접어 삼각형 만들기",en:"Fold diagonally into a triangle",actions:[squashAct({q:-1},[[-1,0,0],[1,0,0]],180)]},
{kind:"half",ko:"삼각형을 다시 반 접기",en:"Fold the triangle in half",actions:[squashAct({side:"moving"},[[0,0,-1],[0,0,1]],180)]},
{kind:"lift",ko:"위쪽 두 겹을 세우기",en:"Lift the upper two layers",actions:[squashAct({side:"moving"},[[0,0,-1],[0,0,1]],-90,"top",{rotateStackNormal:true,reverseOrder:false})]},
{kind:"squash",ko:"두 겹을 벌리고 꼭짓점을 아래에 맞춰 눌러 접기",en:"Spread the pocket and press the corner down",actions:[1,0,3,2].map(panel=>({select:{panel},mechanism:{kind:"squash",panel,size:1,from:0,to:1}}))}]};
function verifySquashFold(r,c,check){
 const near=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<1e-7;
 const start=c.sample(2,1),end=c.sample(3,1),moving=end.filter(f=>f.tags.side==="moving"),fixed=end.filter(f=>f.tags.side==="fixed");
 check(moving.length===4&&fixed.length===2,"connected six sectors");
 check(fixed.every(f=>start.some(g=>g.tags.side==="fixed"&&g.tags.q===f.tags.q&&f.v.every(v=>g.v.some(w=>near(v,w))))),"fixed triangle stays unchanged");
 check(start.filter(f=>f.tags.side==="moving").every(f=>f.v.every(v=>Math.abs(v[0])<1e-7)),"lifted packet vertical");
 check(moving.every(f=>f.v.every(v=>Math.abs(v[1])<1e-7)),"new square is flat");
 for(const p of [[0,0,0],[0,0,1],[.5,0,.5],[-.5,0,.5]])check(moving.some(f=>f.v.some(v=>near(v,p))),"square corner");
 check(moving.flatMap(f=>f.vertices).filter(v=>near(v.uv,[1,0,0])).every(v=>near(v.p,[0,0,1])),"free corner meets lower corner");
 const mid=c.sample(3,.5).filter(f=>f.tags.side==="moving").flatMap(f=>f.v);check(Math.max(...mid.map(v=>v[0]))>.2&&Math.min(...mid.map(v=>v[0]))<-.2,"pocket opens to both sides");
}

referenceFoldModels.push(squashFold);
referenceFoldCatalog.push({"id":"reference-squash-fold","category":"origami","group":"geometry","ko":"눌러 접기 (삼각형 → 사각형)","en":"Squash fold (triangle to square)","level":2,"status":"trial","engineOnly":true,"featured":false,"steps":4,"goalKo":"삼각형을 반 접고 위쪽 두 겹을 세운 뒤 벌려 새로운 사각형으로 눌러 접습니다.","goalEn":"Lift a two-layer triangular flap, open it and flatten into a square.","materialsKo":"15×15cm 양면 단색 색종이 한 장","materialsEn":"One 15 cm square sheet","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"});

const petalGuideK=(2-Math.SQRT2)*Math.SQRT1_2,petalGuideD=Math.SQRT2;
function petalSideGuide(back,sign){
 const axis=[[sign*petalGuideK,petalGuideK,0],[0,petalGuideD,0]],degrees=-sign*(back?-1:1)*180,stack=back?"bottom":"top";
 const fold={kind:"petal-guide-side",ko:(sign===1?"오른쪽":"왼쪽")+" 아래 변을 가운데에 맞추기",en:"Fold "+(sign===1?"right":"left")+" lower edge to center",actions:[{select:{guide:(back?"back":"front")+(sign===1?"-right":"-left"),piece:"side"},axis,degrees,reverseOrder:true,stack}]};
 return [fold,{kind:"petal-guide-unfold",ko:"다시 펼치기",en:"Unfold guide crease",actions:[{...fold.actions[0],degrees:-degrees}]}];
}
function petalTipGuide(){const axis=[[-1,petalGuideK,0],[1,petalGuideK,0]],fold={kind:"petal-guide-top",ko:"닫힌 꼭짓점을 아래로 접어 가로 접기 선 만들기",en:"Fold the closed corner down to form the hinge crease",actions:[{select:{piece:"top"},axis,degrees:-180,reverseOrder:true,stack:"top"}]};return [fold,{kind:"petal-guide-unfold",ko:"다시 펼치기",en:"Unfold",actions:[{...fold.actions[0],degrees:180}]}];}
const petalStep=back=>({...petalCommand(back),ko:back?"반대쪽도 꽃잎 모양으로 접기":"앞쪽 한 겹의 끝을 들어 양옆을 모으기",en:back?"Petal fold the reverse side":"Lift the front tip while bringing both sides inward"});
const petalSeed={id:"reference-petal-fold",sheets:[{material:squareBase.sheets[0].material,regions:petalRegions()}],steps:squareBase.steps};
const frontGuide=[...petalSideGuide(false,1),...petalSideGuide(false,-1),...petalTipGuide()];
const backGuide=[...petalSideGuide(true,1),...petalSideGuide(true,-1)];
const petalFold={...petalSeed,steps:[...petalSeed.steps,...frontGuide,petalStep(false)]};
const birdBase={...petalFold,id:"reference-bird-base",steps:[...petalFold.steps,...backGuide,petalStep(true)]};
function verifyPetalBase(r,c,check){
 const near=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<1e-7,final=c.sample(r.steps.length-1,1),tip=[0,2*(2-Math.SQRT2)*Math.SQRT1_2-Math.SQRT2,0];
 check(final.every(f=>f.v.every(v=>Math.abs(v[2])<1e-7)),"flat packet");
 const corner=(panel,uv)=>final.filter(f=>f.tags.panel===panel).flatMap(f=>f.vertices).filter(v=>near(v.uv,uv));
 for(const panel of [2,3]){const v=corner(panel,[-1,0,1]);check(v.length>0&&v.every(w=>near(w.p,tip)),"front free corner reaches long tip");}
 for(const panel of [7,6]){const v=corner(panel,[1,0,-1]);check(v.length>0&&v.every(w=>near(w.p,r.id==="reference-bird-base"?tip:[0,Math.SQRT2,0])),"rear corner position");}
 check(final.every(f=>f.vertices.every(v=>Math.abs(v.p[0])<=(r.id==="reference-bird-base"?(2-Math.SQRT2)*Math.SQRT1_2:Math.SQRT1_2)+1e-7)),"correct packet width");
 const i=r.steps.findIndex(s=>s.kind==="petal"),mid=c.sample(i,.5);check(mid.some(f=>f.tags.panel===2&&f.tags.piece==="center"&&f.v.some(v=>v[2]>.9)),"front rises during folding");
 if(r.id==="reference-bird-base"){const mid=c.sample(r.steps.length-1,.5);check(mid.some(f=>f.tags.panel===7&&f.tags.piece==="center"&&f.v.some(v=>v[2]<-.9)),"rear rises in opposite direction");}
}

referenceFoldModels.push(petalFold,birdBase);
referenceFoldCatalog.push(...[{"id":"reference-petal-fold","category":"origami","group":"geometry","ko":"꽃잎 접기","en":"Petal fold","level":3,"status":"trial","engineOnly":true,"featured":false,"steps":16,"goalKo":"사각 기본형에서 한 겹의 끝을 들어 올리며 좌우 면을 안으로 접습니다.","goalEn":"Petal fold one side.","materialsKo":"15×15cm 양면 단색 색종이 한 장","materialsEn":"One 15 cm square sheet","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"},{"id":"reference-bird-base","category":"origami","group":"geometry","ko":"새 기본형","en":"Bird base","level":3,"status":"trial","engineOnly":true,"featured":false,"steps":21,"goalKo":"사각 기본형의 양쪽 끝을 각각 꽃잎 접기하여 길고 좁은 기본형을 만듭니다.","goalEn":"Petal fold both sides.","materialsKo":"15×15cm 양면 단색 색종이 한 장","materialsEn":"One 15 cm square sheet","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"}]);

const craneK=(2-Math.SQRT2)*Math.SQRT1_2,craneD=Math.SQRT2,craneSlope=Math.tan(Math.atan(craneK/(craneD-craneK))/2);
function craneNarrow(back,sign){
 const guide=(back?"back":"front")+(sign===1?"-right":"-left"),x=craneSlope*craneD/(1+craneSlope);
 return {kind:"crane-narrow",ko:(back?"뒷면 ":"앞면 ")+(sign===1?"오른쪽":"왼쪽")+" 아래 변을 중심선에 맞추기",en:"Narrow the "+(back?"back":"front")+" "+(sign===1?"right":"left")+" edge",actions:[{select:{guide},plane:{normal:[sign,craneSlope,0],offset:craneSlope*craneD},axis:[[0,craneD,0],[sign*x,x,0]],degrees:sign*(back?-180:180),stack:back?"bottom":"top",reverseOrder:true,tag:{craneNarrowed:true}}]};
}
const cranePreparation={...birdBase,id:"reference-crane-preparation",steps:[...birdBase.steps,...[false,true].flatMap(back=>[1,-1].map(sign=>craneNarrow(back,sign)))]};
function verifyCranePreparation(r,c,check){
 const last=c.sample(r.steps.length-1,1),near=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<1e-7;
 for(const guide of ["front-right","front-left","back-right","back-left"]){const g=last.filter(q=>q.tags.guide===guide),m=g.filter(q=>q.tags.craneNarrowed);check(m.length>0,guide+" folded");check(g.every(q=>q.v.every(v=>Math.abs(v[0])<=craneSlope*(craneD-v[1])+1e-7)),guide+" narrow outline");check(m.some(q=>q.v.some(v=>near(v,[0,craneD-Math.hypot(craneK,craneD-craneK),0]))),guide+" old edge meets center");}
 for(const uv of [[1,0,1],[-1,0,-1]])check(last.flatMap(q=>q.vertices).filter(v=>near(v.uv,uv)).every(v=>near(v.p,[0,craneD,0])),"lower tips remain separate in material space");
}

referenceFoldModels.push(cranePreparation);
referenceFoldCatalog.push({"id":"reference-crane-preparation","category":"origami","group":"geometry","ko":"종이학 준비 — 목·꼬리 좁히기","en":"Crane preparation — narrow the legs","level":3,"status":"trial","engineOnly":true,"featured":false,"steps":25,"goalKo":"새 기본형에서 앞뒤 네 변을 중심선에 맞춰 목과 꼬리를 좁힙니다. 완성된 종이학은 아직 아닙니다.","goalEn":"Narrow the four lower edges after the bird base. Not a finished crane.","materialsKo":"15×15cm 양면 단색 색종이 한 장","materialsEn":"One 15 cm square sheet","quality":"geometry-tested","physical":"not-tested","rights":"traditional-technique","functionStatus":"engine-test"});
export {referenceFolds,verifyReferenceFold,referenceFoldCatalog,referenceFoldModels,complexReferenceFolds,verifyComplexReference,reverseReferenceFolds,verifyReverseReference,squareBase,verifySquareBase,squashFold,verifySquashFold,petalFold,birdBase,verifyPetalBase,cranePreparation,verifyCranePreparation};
