// Batch production candidates; never publishes or certifies physical works.
import {normalizeDraft,buildDraft,newDraft} from "./authoring.js";
import {normalizeTemplate,buildTemplate,templateDraft,templateSpecs} from "./template-authoring.js";
import {createRecipeModel} from "./recipe-model.js";
const MAX=24,copy=v=>JSON.parse(JSON.stringify(v)),round=x=>Math.round(x*1e7)/1e7;
export function normalizeCandidate(d){return d?.schema===1?normalizeDraft(d):normalizeTemplate(d)}
// Flat fold line is canonicalized by its unit normal and offset, independent
// of the endpoints' placement along the same line and of uniform paper scale.
// Template families are grouped even if their adjustable dimensions differ.
export function candidateSignature(d){
 d=normalizeCandidate(d);
 if(d.schema===2)return "template:"+d.template;
 const scale=Math.max(d.width,d.height);
 const folds=d.steps.map(s=>{const dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],l=Math.hypot(dx,dz),n=[-s.side*dz/l,s.side*dx/l];return [round(n[0]),round(n[1]),round((n[0]*s.a[0]+n[1]*s.a[1])/scale),round(s.angle)]});
 return "flat:"+JSON.stringify([round(d.width/scale),round(d.height/scale),folds]);
}
export function exampleBatch(){return [newDraft(),...templateSpecs.map(s=>templateDraft(s.id))]}
export function parseBatch(text){
 if(typeof text!=="string"||text.length>512000)throw Error("Batch JSON exceeds 512000 characters");
 const value=JSON.parse(text),items=Array.isArray(value)?value:value?.drafts;
 if(!Array.isArray(items)||!items.length||items.length>MAX)throw Error("Batch must contain 1–24 drafts");
 return items;
}
export function batchCandidate(raw){
 const d=normalizeCandidate(raw),r=d.schema===1?buildDraft(d):buildTemplate(d),q=r.report;
 const report={geometry:q.geometry.passed,contact:q.contact.passed,layers:q.layers.passed,extra:(q.extra||[]).map(x=>({kind:x.kind,passed:x.passed})),crossings:q.contact.crossings,unresolved:q.layers.unresolved,passed:q.passed};
 if(!q.passed)return {id:d.id,ko:d.ko,en:d.en,status:"failed",report};
 const m=createRecipeModel(r.recipe,r.profiles,r.visual),svg=m.scene(m.steps-1,1,m.camera);
 if(!svg.startsWith("<svg")||/NaN|Infinity|undefined/.test(svg))throw Error("Invalid thumbnail");
 return {id:d.id,ko:d.ko,en:d.en,status:"passed",signature:candidateSignature(d),report,content:{schema:1,recipe:r.recipe,profiles:m.presentation,visual:r.visual||{},metadata:{ko:d.ko,en:d.en,physical:"not-tested",status:"candidate"},thumbnail:svg}};
}
// Evaluate independently so one malformed item never aborts remaining items.
// Keep variants as candidates, but only one representative per signature.
export function runBatch(items){
 if(!Array.isArray(items)||!items.length||items.length>MAX)throw Error("Batch must contain 1–24 drafts");
 const rows=[],ids=new Set(),groups=new Map();
 for(let i=0;i<items.length;i++){
  const raw=items[i];let row;
  try{
   const d=normalizeCandidate(raw);
   if(ids.has(d.id))throw Error("Duplicate candidate ID");
   ids.add(d.id);row=batchCandidate(d);
   if(row.status==="passed"){const prev=groups.get(row.signature);if(prev){row.status="variant";row.variantOf=prev}else groups.set(row.signature,row.id)}
  }catch(e){row={id:typeof raw?.id==="string"?raw.id.slice(0,60):"item-"+(i+1),ko:typeof raw?.ko==="string"?raw.ko.slice(0,100):"",status:"error",error:String(e.message)}}
  rows.push({...row,index:i});
 }
 const count=status=>rows.filter(r=>r.status===status).length;
 return {schema:1,rows,summary:{total:rows.length,representatives:count("passed"),variants:count("variant"),failed:count("failed"),errors:count("error"),published:0,physicalVerified:0}}
}
export function exportBatch(result,{includeVariants=false}={}){
 const selected=result.rows.filter(r=>r.status==="passed"||includeVariants&&r.status==="variant");
 return {schema:1,kind:"workshop-candidate-batch",summary:result.summary,candidates:selected.map(r=>({...r.content,signature:r.signature,variantOf:r.variantOf||null})),report:result.rows.map(({content,...row})=>row)};
}
