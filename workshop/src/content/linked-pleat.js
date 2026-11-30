// A three-panel linked mechanism: each child hinge moves with its parent.
// Normalized length units; 1 unit = 60 mm. Initial sheet lies flat.
const joint=(x,degrees,y=0)=>({axis:[[x,y,0],[x,y,1]],degrees});
const packet=(panel,joints)=>({select:{panel},joints,rotateStackNormal:true});
const root=joint(0,60),tip=joint(1,-120);
export const linkedPleatRecipe={id:"linked-pleat-test",sheets:[{material:{front:"#659985",back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true},regions:[-1,0,1].map((x,i)=>({tags:{panel:i},vertices:[[x,0,0],[x,0,1],[x+1,0,1],[x+1,0,0]]}))}],steps:[
 {kind:"linked-pleat",ko:"두 접기 축을 연동해 주름 만들기",en:"Fold two linked hinges",actions:[packet(1,[root]),packet(2,[root,tip])]},
 {kind:"linked-unfold",ko:"연동된 주름 펼치기",en:"Unfold linked pleats",actions:[packet(1,[joint(0,-60)]),packet(2,[joint(0,-60),joint(.5,120,Math.sqrt(3)/2)])]}
]};
export const linkedProfiles=linkedPleatRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:"two moving panels",fixed:"base panel",target:"continuous hinge chain",cameraRange:{az:[.1,.3,.5,.7],el:[.55,.75,.95]}}));
