// Bounded damped least-squares solver for authoring explicit hinge-chain endpoints.
// All angles are degrees. It solves point targets, not contact forces or closed-loop trajectories.
import {rotate,unit,sub} from "./rigid-fold.js";
const RAD=Math.PI/180, finite3=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function chainPoint(point,joints,angles){
 let p=[...point];for(let i=joints.length-1;i>=0;i--){const j=joints[i],a=j.variable===undefined?j.degrees:angles[j.variable];p=rotate(p,j.axis[0],unit(sub(j.axis[1],j.axis[0])),a*RAD)}return p
}
function linear(A,b){
 const n=b.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(M[i][k])>Math.abs(M[p][k]))p=i;if(Math.abs(M[p][k])<1e-15)return null;[M[k],M[p]]=[M[p],M[k]];const d=M[k][k];for(let j=k;j<=n;j++)M[k][j]/=d;for(let i=0;i<n;i++)if(i!==k){const f=M[i][k];for(let j=k;j<=n;j++)M[i][j]-=f*M[k][j]}}
 return M.map(r=>r[n])
}
export function solveHingeTargets(spec,{tolerance=1e-9,maxIterations=160}={}){
 const {variables,targets}=spec;
 if(!Array.isArray(variables)||!variables.length||variables.length>16||!Array.isArray(targets)||!targets.length||targets.length>64||!Number.isFinite(tolerance)||tolerance<=0||!Number.isInteger(maxIterations)||maxIterations<1||maxIterations>1000)throw Error("invalid constraint specification");
 for(const v of variables)if(![v.min,v.max,v.initial].every(Number.isFinite)||v.min>v.max||v.min< -360||v.max>360||v.initial<v.min||v.initial>v.max)throw Error("invalid joint limits");
 for(const t of targets){
  if(!finite3(t.point)||!finite3(t.target)||!Array.isArray(t.joints)||t.joints.length>16||!Number.isFinite(t.weight??1)||(t.weight??1)<=0)throw Error("invalid point target");
  for(const j of t.joints){if(!Array.isArray(j.axis)||j.axis.length!==2||!j.axis.every(finite3)||Math.hypot(...sub(j.axis[0],j.axis[1]))<1e-9|| (j.variable===undefined?(!Number.isFinite(j.degrees)||Math.abs(j.degrees)>360):(!Number.isInteger(j.variable)||j.variable<0||j.variable>=variables.length)))throw Error("invalid target joint")}
 }
 const residual=x=>targets.flatMap(t=>sub(chainPoint(t.point,t.joints,x),t.target).map(v=>v*Math.sqrt(t.weight??1)));
 const maxError=x=>Math.max(...targets.map(t=>Math.hypot(...sub(chainPoint(t.point,t.joints,x),t.target))));
 const norm2=r=>r.reduce((s,v)=>s+v*v,0);
 let x=variables.map(v=>v.initial),r=residual(x),cost=norm2(r),lambda=1e-5,iterations=0;
 for(;iterations<maxIterations&&maxError(x)>tolerance;iterations++){
  const n=x.length,cols=x.map((v,i)=>{const h=1e-3,lo=Math.max(variables[i].min,v-h),hi=Math.min(variables[i].max,v+h);if(hi-lo<1e-12)return r.map(()=>0);const a=x.slice(),b=x.slice();a[i]=lo;b[i]=hi;const ra=residual(a),rb=residual(b);return rb.map((z,j)=>(z-ra[j])/(hi-lo))});
  const A=cols.map((a,i)=>cols.map((b,j)=>a.reduce((s,v,k)=>s+v*b[k],0)+(i===j?lambda:0))),g=cols.map(a=>-a.reduce((s,v,k)=>s+v*r[k],0)),delta=linear(A,g);
  if(!delta)break;
  const trial=x.map((v,i)=>clamp(v+clamp(delta[i],-25,25),variables[i].min,variables[i].max)),next=residual(trial),c=norm2(next);
  if(c<cost){x=trial;r=next;cost=c;lambda=Math.max(1e-14,lambda*.3)}else{lambda=Math.min(1e12,lambda*10);if(lambda===1e12)break}
 }
 const error=maxError(x);return {converged:error<=tolerance,angles:x,maxError:error,iterations,weightedSquaredError:cost,method:"bounded-damped-least-squares"};
}
export function resolveHingeTargets(spec,options){const result=solveHingeTargets(spec,options);if(!result.converged)throw Error("hinge target not reached: "+JSON.stringify(result));return result}

// Offline trajectory authoring: continuation uses the preceding solution as a seed.
// Curves are verified at interpolation probes; this is not an all-time proof.
export function targetAtPhase(t,u){
 const q=t.progress==="ease-in"?u*u:t.progress==="smooth"?u*u*(3-2*u):u;
 return t.start.map((v,i)=>v+(t.target[i]-v)*q)
}
export function solveHingeTrajectory(spec,{tolerance=1e-4,nodeTolerance=1e-9,minSegments=32,maxSegments=512,maxJointStep=15}={}){
 const {variables,targets}=spec;
 if(!Array.isArray(targets)||targets.some(t=>!finite3(t.start)||!["linear","ease-in","smooth",undefined].includes(t.progress))||!Array.isArray(variables)||variables.some(v=>!Number.isFinite(v.seed)||v.min>0||v.max<0||v.initial!==0)||!Number.isInteger(minSegments)||!Number.isInteger(maxSegments)||minSegments<2||maxSegments<minSegments||maxSegments>1024||!Number.isFinite(tolerance)||tolerance<=0||!Number.isFinite(nodeTolerance)||nodeTolerance<=0||nodeTolerance>tolerance||!Number.isFinite(maxJointStep)||maxJointStep<=0)throw Error("invalid trajectory specification");
 const at=(u,seed)=>({variables:variables.map((v,i)=>({...v,initial:clamp(seed[i],v.min,v.max)})),targets:targets.map(t=>({...t,target:targetAtPhase(t,u)}))});
 const zeros=variables.map(()=>0),start=solveHingeTargets(at(0,zeros),{tolerance:nodeTolerance});
 if(!start.converged||start.angles.some(a=>Math.abs(a)>1e-8))return {converged:false,reason:"start pose mismatch"};
 const errorAt=(u,angles)=>Math.max(...targets.map(t=>Math.hypot(...sub(chainPoint(t.point,t.joints,angles),targetAtPhase(t,u)))));
 let last=null;
 for(let n=minSegments;;n=Math.min(n*2,maxSegments)){
  const nodes=[{u:0,angles:zeros}],failures=[];let iterations=0,peakStep=0;
  for(let i=1;i<=n;i++){
   const prev=nodes[i-1].angles,prev2=i>1?nodes[i-2].angles:zeros,seed=i===1?variables.map(v=>v.seed/n):prev.map((v,j)=>v+v-prev2[j]);
   const res=solveHingeTargets(at(i/n,seed),{tolerance:nodeTolerance});iterations+=res.iterations;
   if(!res.converged){failures.push({u:i/n,maxError:res.maxError});break}
   peakStep=Math.max(peakStep,...res.angles.map((v,j)=>Math.abs(v-prev[j])));nodes.push({u:i/n,angles:res.angles})
  }
  let maxProbeError=0,probes=0;
  if(!failures.length)for(let i=0;i<n;i++)for(const t of [.25,.5,.75]){const a=nodes[i],b=nodes[i+1],u=(i+t)/n,angles=a.angles.map((v,j)=>v+(b.angles[j]-v)*t);maxProbeError=Math.max(maxProbeError,errorAt(u,angles));probes++}
  const converged=!failures.length&&maxProbeError<=tolerance&&peakStep<=maxJointStep;
  last={converged,segments:n,probes,maxProbeError,peakStep,iterations,failures,nodes,method:"sampled-continuation-with-interpolation-check"};
  if(converged||n===maxSegments)return last;
 }
}
export function resolveHingeTrajectory(spec,options){const r=solveHingeTrajectory(spec,options);if(!r.converged)throw Error("hinge trajectory not reached: "+JSON.stringify({segments:r.segments,reason:r.reason,failures:r.failures,maxProbeError:r.maxProbeError,peakStep:r.peakStep}));return r}
export function trajectoryCurve(r,index,{reverse=false}={}){if(!r.converged||!Number.isInteger(index)||index<0||index>=r.nodes[0].angles.length)throw Error("invalid trajectory curve");const end=r.nodes.at(-1).angles[index];return reverse?[...r.nodes].reverse().map(n=>[1-n.u,n.angles[index]-end]):r.nodes.map(n=>[n.u,n.angles[index]])}
