import {referenceFoldModels} from "./content/reference-folds.js";
import {dragonStudies} from "./content/dragon-study.js";
import {hullRecipe,hullProfiles,hullVisual} from "./content/hull-recipes.js";
import {registeredCandidates} from "./content/registered-candidates.js";
import {retentionRecipe,retentionProfiles,retentionVisual} from "./content/retention-recipes.js";
import {assemblyRecipe,assemblyProfiles,assemblyVisual} from "./content/assembly-recipes.js";
import {pocketRecipe,pocketProfiles,pocketVisual} from "./content/pocket-recipes.js";
import {reverseRecipes,reverseProfiles,reverseVisual} from "./content/reverse-recipes.js";
import {linkedPleatRecipe,linkedProfiles} from "./content/linked-pleat.js";
import {flatRecipes} from "./content/fold-recipes.js";
import {createRecipeModel} from "./engine/recipe-model.js";
import * as basic from "../fold-basic.js";
import * as wave from "../wave.js";
import * as dart from "../parallel-dart.js";
import * as plane from "./plane-engine.js";
import * as moon from "./moon-engine.js";
const basicModel=d=>({steps:d.ops.length,camera:d.view,scene:(i,u,o)=>basic.scene(d,i,u,o),labels:d.ops.map(x=>[x.ko,x.en])});
export const models={
...Object.fromEntries(referenceFoldModels.map(r=>[r.id,createRecipeModel(r)])),
...Object.fromEntries(dragonStudies.map(r=>[r.id,createRecipeModel(r)])),
"gusset-paper-boat":createRecipeModel(hullRecipe,hullProfiles,hullVisual),
...Object.fromEntries(registeredCandidates.map(e=>[e.draft.id,createRecipeModel(e.recipe,e.profiles,e.visual)])),
"paper-retention-test":createRecipeModel(retentionRecipe,retentionProfiles,retentionVisual),
"paper-insert-test":createRecipeModel(assemblyRecipe,assemblyProfiles,assemblyVisual),
"waterbomb-pocket-test":createRecipeModel(pocketRecipe,pocketProfiles,pocketVisual),
...Object.fromEntries(reverseRecipes.map(r=>[r.id,createRecipeModel(r,reverseProfiles(r),reverseVisual(r))])),
"linked-pleat-test":createRecipeModel(linkedPleatRecipe,linkedProfiles),
...Object.fromEntries(basic.designs.map(d=>[d.id,basicModel(d)])),
...Object.fromEntries(flatRecipes.map(r=>[r.id,createRecipeModel(r)])),
"wave-screen":{steps:wave.design.steps,camera:{az:.58,el:.42},scene:wave.scene,labels:wave.stepNames.map((s,i)=>[s,i===7?"Open the pleats":"Pleat "+(i+1)])},
"parallel-dart":{steps:dart.design.steps,camera:dart.stepCameras[8],stepCameras:dart.stepCameras,presentation:dart.presentation,scene:dart.scene,labels:dart.labels,audit:dart.physicsAudit,contactAudit:dart.contactAudit,layerAudit:dart.layerAudit,thicknessEstimate:dart.thicknessEstimate},
"plane":{steps:plane.steps,camera:{az:.68,el:.94},scene:plane.scene,labels:plane.labels},
"moonlit-forest":{steps:moon.stages.length,camera:{az:.2,el:.12},scene:moon.scene,labels:moon.stages.map(s=>[s.ko,s.en])}
};
export const thumbnail=id=>{const m=models[id];return m?m.scene(m.steps-1,1,m.camera):null};
