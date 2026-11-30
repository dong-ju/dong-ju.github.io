// A recipe contains material, initial regions and data-only hinge commands.
const W=210/297,K=Math.SQRT2-1,B=.12;
const action=(select,axis,degrees,extra={})=>({select,axis,degrees,...extra});
const zaxis=[[0,0,0],[0,0,1]];
const corner=(s,k)=>action({side:s},[[0,0,0],[s*k,0,1]],s*180,{plane:{normal:[s,0,-k],offset:0},stack:"top",reverseOrder:true});
const wing=s=>action({side:s},[[0,B,0],[0,B,1]],-s*85,{plane:{normal:[0,1,0],offset:B},tag:{wing:true},stack:"top",rotateStackNormal:true});
const step=(kind,ko,en,actions)=>({kind,ko,en,actions});
export const dartRecipe={id:"parallel-dart",sheets:[{material:{front:"#528EB5",back:"#F5E6CD",widthMm:210,heightMm:297},regions:[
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
export const creaseRecipe={id:"engine-crease-test",sheets:[{material:{front:"#91B4A0",back:"#F5E6CD"},regions:[{tags:{},vertices:[[-1,0,-1],[-1,0,1],[1,0,1],[1,0,-1]]}]}],steps:[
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
