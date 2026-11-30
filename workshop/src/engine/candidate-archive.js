// Versioned local candidate archive. Drafts are the source of truth; generated
// SVG and audit outputs are regenerated. No automatic publication.
import {normalizeCandidate,batchCandidate,candidateSignature,diagnoseRow} from "./batch-authoring.js";
const copy=v=>JSON.parse(JSON.stringify(v)),MAX=3000000;
export const emptyArchive=()=>({schema:1,kind:"workshop-local-archive",works:[]});
const note=v=>{if(typeof v!=="string"||v.length>1000)throw Error("Invalid review note");return v.trim()};
function inspect(d){try{const r=batchCandidate(d);return {passed:r.status==="passed",report:r.report,diagnostics:diagnoseRow(r)}}catch(e){const r={status:"error",error:String(e.message)};return {passed:false,error:r.error,diagnostics:diagnoseRow(r)}}}
export function appendRevision(archive,raw,{expectedVersion,reason="",now=new Date().toISOString()}={}){
 const draft=normalizeCandidate(raw),a=copy(archive),w=a.works.find(w=>w.id===draft.id),latest=w?.revisions.at(-1),version=latest?.version||0;
 if(expectedVersion!==version)throw Error("Revision conflict: reload the latest version");
 if(latest&&JSON.stringify(latest.draft)===JSON.stringify(draft))return a;
 if(a.works.length>=500&&!w||version>=100)throw Error("Archive limit exceeded");
 const audit=inspect(draft),rev={version:version+1,created:now,reason:note(reason),draft,signature:candidateSignature(draft),audit,review:{status:"pending",note:""},physical:"not-tested"};
 if(w)w.revisions.push(rev);else a.works.push({id:draft.id,revisions:[rev]});
 if(JSON.stringify(a).length>MAX)throw Error("Archive size limit exceeded; export a backup");
 return a
}
export function reviewRevision(archive,id,version,status,text){
 const a=copy(archive),r=a.works.find(w=>w.id===id)?.revisions.at(-1);
 if(!r||r.version!==version)throw Error("Only the latest revision can be reviewed");
 if(!["pending","changes-requested","geometry-reviewed"].includes(status))throw Error("Invalid review status");
 const n=note(text);if(status!=="pending"&&!n)throw Error("Review note required");
 if(status==="geometry-reviewed"){r.audit=inspect(r.draft);if(!r.audit.passed)throw Error("Failed geometry cannot be approved")}
 r.review={status,note:n};return a
}
export function archiveIndex(a){return a.works.flatMap(w=>{const r=w.revisions.at(-1);return r.audit.passed?[{id:w.id,signature:r.signature}]:[]})}
export function archiveDuplicates(a,draft){const d=normalizeCandidate(draft),sig=candidateSignature(d);return archiveIndex(a).filter(r=>r.id!==d.id&&r.signature===sig).map(r=>r.id)}
export function importArchive(text){
 if(typeof text!=="string"||text.length>MAX)throw Error("Archive size limit exceeded");
 const raw=JSON.parse(text);if(raw?.schema!==1||raw.kind!=="workshop-local-archive"||!Array.isArray(raw.works)||raw.works.length>500)throw Error("Invalid archive");
 let a=emptyArchive();const ids=new Set();
 for(const w of raw.works){if(ids.has(w.id)||!Array.isArray(w.revisions)||!w.revisions.length||w.revisions.length>100)throw Error("Invalid revision list");ids.add(w.id);
 for(let i=0;i<w.revisions.length;i++){const r=w.revisions[i];if(r.version!==i+1||r.draft?.id!==w.id||typeof r.created!=="string"||!Number.isFinite(Date.parse(r.created)))throw Error("Invalid revision sequence");
 a=appendRevision(a,r.draft,{expectedVersion:i,reason:r.reason,now:r.created});if(a.works.at(-1).revisions.length!==i+1)throw Error("Duplicate revision");
 // Imported approval is not trusted; every revision receives fresh audit and pending review.
 }}
 return a
}
export function saveBatchToArchive(archive,items,result,history=[],now=new Date().toISOString()){
 if(!result?.complete||items.length!==result.summary.total)throw Error("Complete batch before archiving");
 let a=copy(archive),saved=0,skipped=0;
 for(const row of result.rows){if(!["passed","variant"].includes(row.status)){skipped++;continue}
 const d=normalizeCandidate(items[row.index]);if(d.id!==row.id)throw Error("Batch input changed");
 const w=a.works.find(w=>w.id===d.id);if(w){skipped++;continue} // revisions require explicit edit
 let version=0;
 for(const h of history.filter(h=>h.index===row.index&&h.id===d.id)){a=appendRevision(a,h.original,{expectedVersion:version,reason:"Before repair",now});version=a.works.find(w=>w.id===d.id).revisions.length}
 a=appendRevision(a,d,{expectedVersion:version,reason:"Batch candidate",now});saved++;
 }
 return {archive:a,saved,skipped}
}
