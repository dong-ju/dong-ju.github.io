// Compare sampled geometry for common-engine models; this is a conservative
// fingerprint, not a proof of equivalence or originality.
import {compileRecipe,sub,dot,cross,unit} from "./rigid-fold.js";
import {batchCandidate,normalizeCandidate,candidateSignature} from "./batch-authoring.js";
import {buildDraft} from "./authoring.js";
import {buildTemplate} from "./template-authoring.js";
const round=x=>Math.round(x*1e6)/1e6,cmp=(a,b)=>a<b?-1:a>b?1:0;
export function geometrySignature(recipe){
 const c=compileRecipe(recipe),initial=c.sample(0,0),pts=initial.flatMap(f=>f.v);
 const o=pts.reduce((s,p)=>s.map((v,i)=>v+p[i]/pts.length),[0,0,0]);
 let scale=0;for(const a of pts)for(const b of pts)scale=Math.max(scale,Math.hypot(...sub(a,b)));if(scale<1e-8)throw Error("Invalid geometry scale");
 const face=initial[0],up=face.normal,edges=face.v.map((p,i)=>unit(sub(face.v[(i+1)%face.v.length],p)));
 const frames=recipe.steps.flatMap((_,k)=>[0,.5,1].map(u=>c.sample(k,u)));
 const signatures=edges.flatMap(x=>[x,x.map(v=>-v)]).map(x=>{
  const z=cross(x,up),coord=p=>[x,up,z].map(v=>round(dot(sub(p,o),v)/scale));
  return JSON.stringify(frames.map(f=>f.map(q=>JSON.stringify([q.sheet,q.vertices.map(v=>JSON.stringify([coord(v.uv),coord(v.p)])).sort(cmp)])).sort(cmp)))
 });
 return signatures.sort(cmp)[0]
}
export function compareRegistry(raw,inventory){
 const d=normalizeCandidate(raw),r=d.schema===1?buildDraft(d):buildTemplate(d),sig=geometrySignature(r.recipe),family=candidateSignature(d);
 return {idConflict:inventory.ids.includes(d.id),matches:inventory.geometry.filter(x=>x.signature===sig||x.family&&x.family===family).map(x=>x.id),coverage:inventory.coverage}
}
export function makeRegistration(archive,id,version,inventory,{goalKo,goalEn,materialsKo,materialsEn,group="geometry",level=1}={}){
 const r=archive.works.find(w=>w.id===id)?.revisions.at(-1);
 if(!r||r.version!==version||r.review.status!=="geometry-reviewed")throw Error("Latest geometry-reviewed revision required");
 const d=normalizeCandidate(r.draft),check=batchCandidate(d);if(check.status!=="passed")throw Error("Geometry recheck failed");
 const comparison=compareRegistry(d,inventory);if(comparison.idConflict||comparison.matches.length)throw Error("Existing ID or equivalent sampled structure: "+comparison.matches.join(", "));
 const labels={goalKo,goalEn,materialsKo,materialsEn};for(const [k,v] of Object.entries(labels))if(typeof v!=="string"||!v.trim()||v.length>300)throw Error("Required registration field: "+k);
 if(!inventory.groups.includes(group)||!Number.isInteger(level)||level<1||level>5)throw Error("Invalid category or level");
 return {schema:1,kind:"workshop-research-registration",draft:d,version,metadata:{...labels,group,level},reviewNote:r.review.note}
}
// Rebuild on ingestion; do not trust uploaded reports or SVG. Research only.
export function rebuildRegistration(p,inventory){
 if(p?.schema!==1||p.kind!=="workshop-research-registration"||!Number.isInteger(p.version)||p.version<1||typeof p.reviewNote!=="string"||!p.reviewNote.trim())throw Error("Invalid registration");
 const d=normalizeCandidate(p.draft),fake={works:[{id:d.id,revisions:[{version:p.version,draft:d,review:{status:"geometry-reviewed",note:p.reviewNote}}]}]};
 const checked=makeRegistration(fake,d.id,p.version,inventory,p.metadata),r=d.schema===1?buildDraft(d):buildTemplate(d);
 return {draft:checked.draft,version:checked.version,metadata:checked.metadata,reviewNote:checked.reviewNote,steps:r.recipe.steps.length}
}
export function registrationCatalog(e){return {id:e.draft.id,category:"origami",group:e.metadata.group,ko:e.draft.ko,en:e.draft.en,level:e.metadata.level,status:"trial",engineOnly:true,featured:false,steps:e.steps,goalKo:e.metadata.goalKo,goalEn:e.metadata.goalEn,materialsKo:e.metadata.materialsKo,materialsEn:e.metadata.materialsEn,quality:"geometry-reviewed",physical:"not-tested",rights:"pending",functionStatus:"not-tested"}}
