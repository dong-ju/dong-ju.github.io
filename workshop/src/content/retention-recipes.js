// Two sheets, with one folded receiver flap acting as a directional stop.
import {makeAssemblyRecipe,assemblyFrame} from "./assembly-recipes.js";
import {gateCommand} from "../engine/retention.js";
export function makeRetentionRecipe({angle=75,flapLength=.5,travel=1.85}={}){
 if(!Number.isFinite(flapLength)||flapLength<=0||flapLength>.8)throw Error("invalid gate length");
 const r=makeAssemblyRecipe({angle,travel}),a=angle*Math.PI/180,axis=[[0,0,2],[-Math.cos(a),Math.sin(a),2]];
 r.id="paper-retention-test";
 r.sheets[0].regions.push({tags:{part:"receiver",side:-1,gate:true},vertices:[[-1,0,2],[-1,0,2+flapLength],[0,0,2+flapLength],[0,0,2]]});
 // Give wall and gate distinct tags; the initial fold selects both.
 r.steps.push(gateCommand({select:{gate:true},axis,degrees:90}),gateCommand({select:{gate:true},axis,degrees:-90,open:true}),{kind:"extract",ko:"끼운 종이를 다시 빼기",en:"Remove the insert",actions:[{select:{part:"insert"},translate:[0,0,travel]}]});
 return r
}
export const retentionRecipe=makeRetentionRecipe();
export const retentionProbe={insert:{part:"insert"},gate:{gate:true},direction:[0,0,1],distance:1.85};
export const retentionProfiles=retentionRecipe.steps.map(s=>({kind:s.kind,view:"side-oblique",focus:s.kind.includes("gate")?"retaining flap and mouth":"moving paper",fixed:"receiver",target:"directional retention",cameraRange:{az:[.45,.75,1.05,1.35],el:[.35,.55,.75]}}));
export const retentionVisual={hiddenCreases:[{normal:[1,0,0],offset:0,beforeStep:0,atStart:true},{normal:[0,0,1],offset:2,beforeStep:3,atStart:true}]};
