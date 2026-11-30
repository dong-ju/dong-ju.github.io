// Compile one recipe into the same model contract consumed by the React player.
import {thicknessEstimate} from "./layer-audit.js";
import {auditContacts} from "./contact-audit.js";
import {compileRecipe,auditRecipe} from "./rigid-fold.js";
import {createRigidPresentation} from "./rigid-view.js";
export function createRecipeModel(recipe,profiles=recipe.steps.map(s=>({kind:s.kind,view:"overhead-oblique",focus:"moving packet",fixed:"remaining paper",target:"hinge alignment"})),options={}){
 const compiled=compileRecipe(recipe),view=createRigidPresentation(compiled,profiles,options);return {steps:recipe.steps.length,camera:view.stepCameras.at(-1),stepCameras:view.stepCameras,presentation:profiles,labels:recipe.steps.map(s=>[s.ko,s.en]),scene:view.scene,audit:()=>auditRecipe(compiled),contactAudit:()=>auditContacts(compiled),layerAudit:view.layerAudit,thicknessEstimate:()=>thicknessEstimate(compiled,view.layerAudit())};
}
