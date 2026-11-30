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
