// Independent research models, one intact rectangular sheet per model.
import {reverseFoldCommand} from "../engine/reverse-fold.js";
const axis=[[0,0,0],[0,0,1]],Z=1.5;
const region=(side,part,v)=>({tags:{side,part},vertices:side===1?v:[...v].reverse().map(([x,y,z])=>[-x,y,z])});
const center=degrees=>[-1,1].map(s=>({select:{side:s},axis,degrees:s*degrees,rotateStackNormal:true}));
export function makeReverseRecipe(slope){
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
export const reverseRecipes=[makeReverseRecipe(1),makeReverseRecipe(-1)];
export const reverseProfiles=recipe=>recipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:s.kind.includes("reverse")?"tip panels":"center crease",fixed:"hinge vertex",target:"shared tip and layer relation",cameraRange:{az:[.55,.8,1.05,1.3],el:[.35,.55,.75]}}));
export const reverseVisual=recipe=>({hiddenCreases:[{normal:[1,0,0],offset:0,beforeStep:0,atStart:true},...[-1,1].map(s=>({normal:[-s*recipe.steps[2].creaseSlope,0,1],offset:0,beforeStep:2,atStart:true}))]});
