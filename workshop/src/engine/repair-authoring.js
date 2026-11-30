// Bounded, opt-in repair proposals. Never mutate source drafts or silently
// change fold direction, topology, identity, materials or step sequence.
import {normalizeCandidate,batchCandidate,diagnoseRow} from "./batch-authoring.js";
import {buildDraft} from "./authoring.js";
import {compileRecipe} from "./rigid-fold.js";
const clone=v=>JSON.parse(JSON.stringify(v)),round=x=>Math.round(x*1e6)/1e6;
function evaluate(d){try{const row=batchCandidate(d);return {...row,diagnostics:diagnoseRow(row)}}catch(e){const row={id:d?.id,status:"error",error:String(e.message)};return {...row,diagnostics:diagnoseRow(row)}}}
function options(d,row){
 const out=[],add=(candidate,changes,reason)=>out.push({draft:candidate,changes,reason});
 if(d.schema===2){
  if(d.template==="retention"&&row.diagnostics.includes("retention")){
   // A maximum 5mm increase preserves the intended stop, not an arbitrary redesign.
   for(const delta of [.5,1,2,3,4,5]){const v=round(d.params.flap+delta);if(v>40)continue;const x=clone(d);x.params.flap=v;add(x,[{path:"params.flap",before:d.params.flap,after:v,unit:"mm"}],"retention-clearance")}
  }
  if(d.template==="insert"&&row.diagnostics.includes("insertion")){
   for(const delta of [-1,1,-2,2,-3,3,-5,5]){const v=round(d.params.travel+delta);if(v<65||v>100)continue;const x=clone(d);x.params.travel=v;add(x,[{path:"params.travel",before:d.params.travel,after:v,unit:"mm"}],"insertion-depth")}
  }
 }else if(row.diagnostics.includes("crease-outside")){
  const match=row.error?.match(/at step (\d+)/),k=Number(match?.[1])-1;
  if(!Number.isInteger(k)||k<0||k>=d.steps.length)return out;
  let faces;try{faces=k===0?[[[-d.width/2,-d.height/2],[-d.width/2,d.height/2],[d.width/2,d.height/2],[d.width/2,-d.height/2]]]:compileRecipe(buildDraft({...d,steps:d.steps.slice(0,k)}).recipe).sample(k-1,1).map(f=>f.v.map(p=>[p[0]*100,p[2]*100]))}catch{return out}
  const s=d.steps[k],dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],l=Math.hypot(dx,dz),n=[-dz/l,dx/l],proj=p=>p[0]*n[0]+p[1]*n[1],lo=Math.min(...faces.flat().map(proj)),hi=Math.max(...faces.flat().map(proj)),offset=proj(s.a);
  // Move parallel, at most 2 mm and 2% of the short paper edge; no sign or angle changes.
  const max=Math.min(2,.02*Math.min(d.width,d.height)),margin=Math.min(.5,(hi-lo)/10);
  if(!(hi-lo>1e-6))return out;
  for(const m of [margin,Math.min(1,(hi-lo)/5)]){const target=Math.max(lo+m,Math.min(hi-m,offset)),delta=target-offset;if(Math.abs(delta)>max+1e-9||Math.abs(delta)<1e-8)continue;const x=clone(d),changes=[];for(const key of ["a","b"]){const p=s[key].map((v,i)=>round(v+n[i]*delta));x.steps[k][key]=p;changes.push({path:"steps."+k+"."+key,before:s[key],after:p,unit:"mm"})}add(x,changes,"parallel-crease-nudge")}
 }
 return out;
}
export function proposeRepair(raw){
 let original;try{original=normalizeCandidate(raw)}catch(e){return {status:"manual",reason:"invalid-input",original:clone(raw),attempts:[]}}
 const row=evaluate(original);if(row.status==="passed")return {status:"unchanged",original,attempts:[]};
 const attempts=[];
 for(const option of options(original,row)){
  const result=evaluate(option.draft);attempts.push({changes:option.changes,reason:option.reason,passed:result.status==="passed",diagnostics:result.diagnostics});
  if(result.status==="passed")return {status:"proposed",original,proposed:option.draft,changes:option.changes,reason:option.reason,originalDiagnostics:row.diagnostics,attempts,report:result.report}
 }
 return {status:"manual",original,reason:"no-bounded-repair",originalDiagnostics:row.diagnostics,attempts}
}
// Only rows that actually failed a build are considered. Duplicate IDs and
// malformed input require explicit user correction, not renaming or coercion.
export function proposeBatchRepairs(items,result){
 if(!result?.complete||!Array.isArray(items)||items.length!==result.summary.total)throw Error("Complete batch before repair");
 return result.rows.filter(r=>r.status==="failed"||r.status==="error"&&!r.diagnostics.includes("duplicate-id")).map(r=>({index:r.index,id:r.id,...proposeRepair(items[r.index])}));
}
// User chooses indices explicitly. Revalidation by the normal queue is mandatory.
export function applyRepairProposals(items,proposals,indices){
 if(!Array.isArray(indices)||new Set(indices).size!==indices.length)throw Error("Invalid repair selection");
 const out=clone(items),history=[];
 for(const index of indices){const p=proposals.find(x=>x.index===index);if(!p||p.status!=="proposed"||JSON.stringify(normalizeCandidate(out[index]))!==JSON.stringify(p.original))throw Error("Repair proposal is stale");
  const verified=proposeRepair(out[index]);if(verified.status!=="proposed"||JSON.stringify(verified.proposed)!==JSON.stringify(p.proposed))throw Error("Repair proposal failed revalidation");
  out[index]=clone(verified.proposed);history.push({index,id:p.id,original:verified.original,proposed:verified.proposed,changes:verified.changes,reason:verified.reason,attempts:verified.attempts})}
 return {items:out,history}
}
