import {pocketRegions,pocketCommand} from "../engine/pocket-mechanism.js";
export function makePocketRecipe(size=1,opening=.55){
 if(!Number.isFinite(opening)||opening<=0||opening>=1)throw Error("invalid pocket opening");
 const step=(from,to,ko,en)=>({...pocketCommand({from,to,size}),ko,en});
 return {id:"waterbomb-pocket-test",sheets:[{material:{front:"#659985",back:"#F5E6CD",thicknessMm:.1,thicknessAssumed:true},regions:pocketRegions(size)}],steps:[
 step(0,1,"양옆을 안으로 모아 삼각 기본형 만들기","Collapse into triangle base"),
 step(1,opening,"겹친 종이 사이를 벌리기","Open the pocket"),
 step(opening,1,"양옆을 모아 눌러 접기","Collapse the pocket flat")
 ]}
}
export const pocketRecipe=makePocketRecipe();
export const pocketProfiles=pocketRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:"six connected panels",fixed:"center vertex",target:"pocket opening and flat collapse",cameraRange:{az:[.45,.7,.95,1.2],el:[.35,.55,.75]}}));
export const pocketVisual={hiddenCreases:[{normal:[1,0,0],offset:0,beforeStep:0,atStart:true},{normal:[0,0,1],offset:0,beforeStep:0,atStart:true},{normal:[1,0,1],offset:0,beforeStep:0,atStart:true},{normal:[1,0,-1],offset:0,beforeStep:0,atStart:true}]};
