// Parameterized mechanism templates. These are complete compatible starting layouts,
// not arbitrary appendable folds. Rebuild the recipe from validated inputs only.
import {linkedPleatRecipe,linkedProfiles} from "../content/linked-pleat.js";
import {makeReverseRecipe,reverseProfiles,reverseVisual} from "../content/reverse-recipes.js";
import {makePocketRecipe,pocketProfiles,pocketVisual} from "../content/pocket-recipes.js";
import {makeAssemblyRecipe,assemblyFrame,assemblyProfiles,assemblyVisual} from "../content/assembly-recipes.js";
import {makeRetentionRecipe,retentionProbe,retentionProfiles,retentionVisual} from "../content/retention-recipes.js";
import {compileRecipe,auditRecipe} from "./rigid-fold.js";
import {auditContacts} from "./contact-audit.js";
import {auditLayers} from "./layer-audit.js";
import {auditInsertion} from "./assembly.js";
import {auditRetention} from "./retention.js";
export const templateSpecs=[
 {id:"pleat",ko:"연동 주름",en:"Linked pleat",params:[],unitsMm:60},
 {id:"inside",ko:"안쪽 역접기",en:"Inside reverse fold",params:[["slope","접기선 기울기","Crease slope",.25,1.4,.05,1]],unitsMm:50},
 {id:"outside",ko:"바깥쪽 역접기",en:"Outside reverse fold",params:[["slope","접기선 기울기","Crease slope",.25,1.4,.05,1]],unitsMm:50},
 {id:"pocket",ko:"포켓 열기·닫기",en:"Pocket opening and collapse",params:[["size","종이 반폭 (cm)","Half width (cm)",5,15,.5,10],["opening","닫힘 비율","Closure fraction",.2,.85,.05,.55]],unitsMm:100},
 {id:"insert",ko:"종이 끼우기",en:"Paper insertion",params:[["angle","받침 접기 각도","Channel angle",60,80,1,75],["travel","삽입 이동 거리 (mm)","Insertion travel (mm)",65,100,1,70]],unitsMm:50},
 {id:"retention",ko:"방향 제한형 이탈 방지",en:"Directional retention",params:[["angle","받침 접기 각도","Channel angle",60,80,1,75],["flap","차단 날개 길이 (mm)","Gate length (mm)",.5,40,.5,25]],unitsMm:50}
];
const copy=v=>JSON.parse(JSON.stringify(v));
export function templateDraft(id="pleat"){const s=templateSpecs.find(s=>s.id===id);if(!s)throw Error("Unknown template");return {schema:2,template:id,id:"local-"+id,ko:s.ko,en:s.en,front:"#659985",back:"#F5E6CD",secondFront:"#548CB3",thickness:.1,params:Object.fromEntries(s.params.map(p=>[p[0],p[6]]))}}
export function normalizeTemplate(d){const s=templateSpecs.find(s=>s.id===d?.template);if(d?.schema!==2||!s||typeof d.id!=="string"||!/^[a-z0-9-]{1,60}$/.test(d.id))throw Error("Invalid template ID");const out=templateDraft(s.id);out.id=d.id;for(const k of ["ko","en"]){if(typeof d[k]!=="string"||!d[k].trim()||d[k].length>100)throw Error("Invalid title");out[k]=d[k].trim()}for(const k of ["front","back","secondFront"]){if(typeof d[k]!=="string"||!/^#[0-9a-f]{6}$/i.test(d[k]))throw Error("Invalid color");out[k]=d[k]}const num=(v,lo,hi)=>{if(!["number","string"].includes(typeof v)||!String(v).trim()||!Number.isFinite(Number(v))||Number(v)<lo||Number(v)>hi)throw Error("Parameter outside range "+lo+"–"+hi);return Number(v)};out.thickness=num(d.thickness,.01,2);for(const [k,,,lo,hi] of s.params)out.params[k]=num(d.params?.[k],lo,hi);return out}
export function importTemplate(s){if(typeof s!=="string"||s.length>64000)throw Error("Invalid draft size");return normalizeTemplate(JSON.parse(s))}
export function buildTemplate(d){
 const draft=normalizeTemplate(d),p=draft.params;let recipe,profiles,visual={},extra=[];
 switch(draft.template){
 case "pleat":recipe=copy(linkedPleatRecipe);profiles=linkedProfiles;break;
 case "inside":case "outside":recipe=makeReverseRecipe(p.slope*(draft.template==="inside"?1:-1));profiles=reverseProfiles(recipe);visual=reverseVisual(recipe);break;
 case "pocket":recipe=makePocketRecipe(p.size/10,p.opening);profiles=pocketProfiles;visual=pocketVisual;break;
 case "insert":recipe=makeAssemblyRecipe({angle:p.angle,travel:p.travel/50});profiles=assemblyProfiles;visual=assemblyVisual;break;
 case "retention":recipe=makeRetentionRecipe({angle:p.angle,flapLength:p.flap/50});profiles=retentionProfiles;visual=retentionVisual;break;
 }
 recipe.id=draft.id;const unitsMm=templateSpecs.find(s=>s.id===draft.template).unitsMm;recipe.unitsMm=unitsMm;
 recipe.sheets.forEach((s,i)=>{s.material={...s.material,front:i===0?draft.front:draft.secondFront,back:draft.back,thicknessMm:draft.thickness,thicknessAssumed:true}});
 const c=compileRecipe(recipe),geometry=auditRecipe(c),contact=auditContacts(c),layers=auditLayers(c);
 if(draft.template==="insert")extra.push({kind:"insertion",...auditInsertion(c,2,assemblyFrame)});
 if(draft.template==="retention"){const q=copy(recipe);for(const r of q.sheets[0].regions)if(!r.tags.gate)r.tags.gate=false;extra.push({kind:"insertion",...auditInsertion(compileRecipe(q),2,{...assemblyFrame,left:{part:"receiver",side:-1,gate:false}})});for(const [i,k] of [2,3,4].entries())extra.push({kind:"retention",...auditRetention(c,k,{...retentionProbe,expectedBlocked:i===1})})}
 return {draft,recipe,profiles,visual,report:{geometry,contact,layers,extra,passed:geometry.passed&&contact.passed&&layers.passed&&extra.every(q=>q.passed)}}
}
// Snap to actual corners, edge midpoints and projected edge points; nearest wins.
// Pixel tolerance is converted to world millimetres by the calling SVG.
export function snapCreasePoint(point,faces,tolerance){
 if(!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite)||!Number.isFinite(tolerance)||tolerance<0)throw Error("Invalid snap input");
 let best={point:[...point],distance:Infinity,kind:"free"};
 const test=(p,kind)=>{const d=Math.hypot(p[0]-point[0],p[1]-point[1]);if(d<=tolerance&&d<best.distance-1e-9)best={point:[...p],distance:d,kind}};
 for(const poly of faces)for(const v of poly)test(v,"corner");
 for(const poly of faces)for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];test(a.map((v,j)=>(v+b[j])/2),"midpoint")}
 // Prefer landmarks within tolerance to nearby arbitrary edge projections.
 if(best.kind!=="free")return best;
 for(const poly of faces)for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],d=b.map((v,j)=>v-a[j]),l=d[0]*d[0]+d[1]*d[1];if(l<1e-9)continue;const t=Math.max(0,Math.min(1,((point[0]-a[0])*d[0]+(point[1]-a[1])*d[1])/l));test(a.map((v,j)=>v+t*d[j]),"edge")}
 return best;
}
