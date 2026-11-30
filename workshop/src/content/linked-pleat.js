// Authoring target: free edge of a three-panel pleat meets a specified position.
// Limits select the intended mountain/valley branch; the solver computes angles.
import {resolveHingeTargets,chainPoint} from "../engine/hinge-solver.js";
const joint=(x,degrees,y=0)=>({axis:[[x,y,0],[x,y,1]],degrees});
const packet=(panel,joints)=>({select:{panel},joints,rotateStackNormal:true});
const axes=[{axis:[[0,0,0],[0,0,1]],variable:0},{axis:[[1,0,0],[1,0,1]],variable:1}];
export const pleatTarget={variables:[{min:10,max:85,initial:35},{min:-160,max:-20,initial:-70}],targets:[{point:[2,0,0],target:[1,0,0],joints:axes}]};
export const pleatSolution=resolveHingeTargets(pleatTarget);
const [a,b]=pleatSolution.angles,root=joint(0,a),tip=joint(1,b),p=chainPoint([1,0,0],[axes[0]],pleatSolution.angles);
export const linkedPleatRecipe={id:"linked-pleat-test",sheets:[{material:{front:"#659985",back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true},regions:[-1,0,1].map((x,i)=>({tags:{panel:i},vertices:[[x,0,0],[x,0,1],[x+1,0,1],[x+1,0,0]]}))}],steps:[
 {kind:"linked-pleat",ko:"두 접기 축을 연동해 주름 만들기",en:"Fold two linked hinges",actions:[packet(1,[root]),packet(2,[root,tip])]},
 {kind:"linked-unfold",ko:"연동된 주름 펼치기",en:"Unfold linked pleats",actions:[packet(1,[joint(0,-a)]),packet(2,[joint(0,-a),joint(p[0],-b,p[1])])]}
]};
export const linkedProfiles=linkedPleatRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:"two moving panels",fixed:"base panel",target:"continuous hinge chain",cameraRange:{az:[.1,.3,.5,.7],el:[.55,.75,.95]}}));
