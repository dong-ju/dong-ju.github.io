// Zero-thickness convex paper face contact classification; no collision response.
import {sub,dot,cross,unit,angularTravel} from "./rigid-fold.js";
const E=1e-8,add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),norm=a=>Math.hypot(...a);
function bounds(v){return [0,1,2].map(i=>[Math.min(...v.map(p=>p[i])),Math.max(...v.map(p=>p[i]))])}
function overlapBounds(a,b,e){return a.every(([lo,hi],i)=>hi>=b[i][0]-e&&b[i][1]>=lo-e)}
function section(v,dist,axis,e){const points=[];for(let i=0;i<v.length;i++){const j=(i+1)%v.length,a=dist[i],b=dist[j];if(Math.abs(a)<=e)points.push(v[i]);if((a>e&&b< -e)||(a< -e&&b>e))points.push(add(v[i],mul(sub(v[j],v[i]),a/(a-b))))}if(!points.length)return null;const t=points.map(p=>dot(p,axis));return [Math.min(...t),Math.max(...t)]}
const span=(a,b)=>Math.min(a[1],b[1])-Math.max(a[0],b[0]);
function planar(a,b,n,e){ // SAT: positive overlap on all in-plane separating axes means area overlap.
 let contact=false;for(const p of [a,b])for(let i=0;i<p.length;i++){const edge=sub(p[(i+1)%p.length],p[i]),axis=cross(n,edge);if(norm(axis)<=e)continue;const q=unit(axis),range=v=>{let x=v.map(p=>dot(p,q));return [Math.min(...x),Math.max(...x)]},d=span(range(a),range(b));if(d< -e)return "separate";if(d<=e)contact=true}return contact?"boundary-contact":"coplanar-overlap"
}
export function classifyFaces(a,b,epsilon=E){
 const A=a.v,B=b.v,n=a.normal,m=b.normal;
 if(!overlapBounds(bounds(A),bounds(B),epsilon))return "separate";
 const da=A.map(p=>dot(sub(p,B[0]),m)),db=B.map(p=>dot(sub(p,A[0]),n));
 const line=cross(n,m),l=norm(line);
 if(l<=epsilon){if(da.some(x=>Math.abs(x)>epsilon))return "separate";return planar(A,B,n,epsilon)}
 const side=d=>Math.min(...d)>epsilon||Math.max(...d)< -epsilon;
 if(side(da)||side(db))return "separate";
 const axis=mul(line,1/l),ra=section(A,da,axis,epsilon),rb=section(B,db,axis,epsilon);
 if(!ra||!rb||span(ra,rb)< -epsilon)return "separate";
 const straddles=d=>Math.min(...d)< -epsilon&&Math.max(...d)>epsilon;
 return straddles(da)&&straddles(db)&&span(ra,rb)>epsilon?"interior-crossing":"boundary-contact"
}
export function auditContacts(compiled,{samplesPerHalfTurn=72,maxExamples=16,epsilon=E}={}){
 if(!Number.isInteger(samplesPerHalfTurn)||samplesPerHalfTurn<8||samplesPerHalfTurn>720)throw Error("invalid contact resolution");
 const steps=[],examples=[];let frames=0,pairs=0,crossings=0,overlaps=0,boundaries=0;
 for(let k=0;k<compiled.records.length;k++){
  const degrees=Math.max(...compiled.records[k].step.actions.map(a=>angularTravel(a)));
  const travel=Math.max(0,...compiled.records[k].step.actions.map(a=>a.translate?Math.hypot(...a.translate):0));const divisions=Math.max(8,Math.ceil(degrees/180*samplesPerHalfTurn),Math.ceil(travel*72));let counts={step:k+1,kind:compiled.records[k].step.kind,frames:divisions+1,crossings:0,crossingFrames:0,coplanarOverlaps:0,boundaryContacts:0};
  for(let i=0;i<=divisions;i++){const u=i/divisions,f=compiled.sample(k,u);frames++;let hit=false;for(let a=0;a<f.length;a++)for(let b=a+1;b<f.length;b++){pairs++;const type=classifyFaces(f[a],f[b],epsilon);if(type==="interior-crossing"){hit=true;counts.crossings++;if(examples.length<maxExamples)examples.push({step:k+1,phase:u,faces:[a,b],sheets:[f[a].sheet,f[b].sheet],tags:[f[a].tags,f[b].tags]})}else if(type==="coplanar-overlap")counts.coplanarOverlaps++;else if(type==="boundary-contact")counts.boundaryContacts++}if(hit)counts.crossingFrames++}
  crossings+=counts.crossings;overlaps+=counts.coplanarOverlaps;boundaries+=counts.boundaryContacts;steps.push(counts)
 }
 return {method:"sampled-zero-thickness-convex-faces",frames,pairs,crossings,coplanarOverlaps:overlaps,boundaryContacts:boundaries,steps,examples,passed:crossings===0,limitations:["Discrete sampling; crossings between samples may be missed.","Coplanar overlaps are reported, not validated for stack order or finite thickness.","Boundary contacts are not collision response or friction.","Convex planar faces only."]}
}
