// Data-only dart recipe; common kinematics and visual engines drive the app.
import {thicknessEstimate as estimateThickness} from "./src/engine/layer-audit.js";
import {auditContacts} from "./src/engine/contact-audit.js";
import {compileRecipe,auditRecipe} from "./src/engine/rigid-fold.js";
import {createRigidPresentation} from "./src/engine/rigid-view.js";
import {dartRecipe,dartPresentation,dartVisual} from "./src/content/fold-recipes.js";
export const design={id:dartRecipe.id,ko:"평행 날개 다트 비행기",en:"Parallel-wing dart",steps:dartRecipe.steps.length,materials:"A4 80g/㎡ 종이 한 장",goal:"접힌 두꺼운 앞부분, 평행 날개 접기선과 약 5도 상반각을 적용한 무접착 활공 후보. 비행 성능은 실측 전."};
export const labels=dartRecipe.steps.map(s=>[s.ko,s.en]);
export const presentation=dartPresentation;
const compiled=compileRecipe(dartRecipe);
const view=createRigidPresentation(compiled,presentation,dartVisual);
export const stepCameras=view.stepCameras;
export const scene=view.scene;
export const presentationAudit=view.presentationAudit;
export const mesh=(stage,u)=>compiled.sample(stage,u);
export const physicsAudit=()=>auditRecipe(compiled);
export const contactAudit=()=>auditContacts(compiled);
export const layerAudit=view.layerAudit;
export const thicknessEstimate=()=>estimateThickness(compiled,view.layerAudit());
export function paperSVG(front){const m=dartRecipe.sheets[0].material;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm"><rect width="210" height="297" fill="'+(front?m.front:m.back)+'"/></svg>'}
