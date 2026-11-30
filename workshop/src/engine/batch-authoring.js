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
// Checkpoint data contains input and completed rows. Restore replays input, not
// untrusted rendered HTML. An optional trusted local signature index is explicit.
export function createBatchQueue(items,known=[]){
 if(!Array.isArray(items)||!items.length||items.length>MAX)throw Error("Batch must contain 1–24 drafts");
 if(!Array.isArray(known)||known.length>10000||known.some(v=>typeof v?.id!=="string"||!(/^[a-z0-9-]{1,60}$/).test(v.id)||typeof v.signature!=="string"||v.signature.length>4096))throw Error("Invalid candidate index");
 return {items:copy(items),known:copy(known),rows:[],cursor:0,ids:new Set(known.map(v=>v.id)),groups:new Map(known.map(v=>[v.signature,v.id]))}
}
export function diagnoseRow(row){
 if(row.status==="error"){const e=row.error||"";return /Duplicate/.test(e)?["duplicate-id"]: /Crease must divide/.test(e)?["crease-outside"]: /Only the final/.test(e)?["nonflat-prefix"]: /color/i.test(e)?["invalid-color"]:["invalid-input"]}
 if(row.status!=="failed")return [];
 const r=row.report;return [...(!r.geometry?["geometry"]:[]),...(!r.contact?["crossing"]:[]),...(!r.layers?["layer-order"]:[]),...r.extra.filter(v=>!v.passed).map(v=>v.kind==="retention"?"retention":"insertion")].filter((v,i,a)=>a.indexOf(v)===i)
}
export function advanceBatch(q){
 if(q.cursor>=q.items.length)return false;
 const i=q.cursor,raw=q.items[i];let row;
 try{
  const d=normalizeCandidate(raw);
  if(q.ids.has(d.id))throw Error("Duplicate candidate ID");
  q.ids.add(d.id);row=batchCandidate(d);
  if(row.status==="passed"){const prev=q.groups.get(row.signature);if(prev){row.status="variant";row.variantOf=prev}else q.groups.set(row.signature,row.id)}
 }catch(e){row={id:typeof raw?.id==="string"?raw.id.slice(0,60):"item-"+(i+1),ko:typeof raw?.ko==="string"?raw.ko.slice(0,100):"",status:"error",error:String(e.message)}}
 q.rows.push({...row,index:i,diagnostics:diagnoseRow(row)});q.cursor++;return true
}
export function batchSnapshot(q){
 const rows=q.rows.slice(),count=status=>rows.filter(r=>r.status===status).length;
 return {schema:1,rows,summary:{total:q.items.length,representatives:count("passed"),variants:count("variant"),failed:count("failed"),errors:count("error"),published:0,physicalVerified:0},processed:q.cursor,complete:q.cursor===q.items.length}
}
export function checkpointBatch(q){return {schema:1,kind:"workshop-batch-checkpoint",items:copy(q.items),known:copy(q.known),processed:q.cursor}}
export function restoreBatch(checkpoint){
 if(checkpoint?.schema!==1||checkpoint.kind!=="workshop-batch-checkpoint"||!Number.isInteger(checkpoint.processed))throw Error("Invalid checkpoint");
 const q=createBatchQueue(checkpoint.items,checkpoint.known);
 if(checkpoint.processed<0||checkpoint.processed>q.items.length)throw Error("Invalid checkpoint position");
 while(q.cursor<checkpoint.processed)advanceBatch(q);
 return q
}
export function mergeCandidateIndex(known,result){
 const next=new Map(known.map(v=>[v.id,v]));
 for(const r of result.rows)if(r.status==="passed"||r.status==="variant")next.set(r.id,{id:r.id,signature:r.signature});
 if(next.size>10000)throw Error("Candidate index limit exceeded");
 return [...next.values()]
}
export function runBatch(items){const q=createBatchQueue(items);while(advanceBatch(q)){}return batchSnapshot(q)}
export function exportBatch(result,{includeVariants=false}={}){
 const selected=result.rows.filter(r=>r.status==="passed"||includeVariants&&r.status==="variant");
 return {schema:1,kind:"workshop-candidate-batch",summary:result.summary,candidates:selected.map(r=>({...r.content,signature:r.signature,variantOf:r.variantOf||null})),report:result.rows.map(({content,...row})=>row)};
}
