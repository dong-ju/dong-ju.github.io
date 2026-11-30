import {insertCommand} from "../engine/assembly.js";
// Two independent sheets: a V-shaped receiver and a flat insert.
// Normalized unit = 50 mm. The receiver is not represented as a closed pouch.
export function makeAssemblyRecipe({angle=75,lower=.35,upper=.8,travel=1.4,offset=0}={}){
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
export const assemblyRecipe=makeAssemblyRecipe();
export const assemblyFrame={origin:[0,0,2],widthAxis:[1,0,0],heightAxis:[0,1,0],depthAxis:[0,0,-1],left:{part:"receiver",side:-1},right:{part:"receiver",side:1},insert:{part:"insert"},unitsMm:50,minDepth:.8};
export const assemblyProfiles=assemblyRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:s.kind==="insert"?"insert and channel mouth":"moving paper",fixed:"receiver",target:"insertion clearance",cameraRange:{az:[.5,.8,1.1,1.4],el:[.35,.55,.75]}}));
export const assemblyVisual={hiddenCreases:[{normal:[1,0,0],offset:0,beforeStep:0,atStart:true}]};
