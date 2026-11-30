// Coplanar contact order at completed fold states; not a finite-thickness solver.
import {sub,dot,cross,polygonArea} from "./rigid-fold.js";
import {classifyFaces} from "./contact-audit.js";
const E=1e-8,add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s);
function canonical(n){let i=0;for(let j=1;j<3;j++)if(Math.abs(n[j])>Math.abs(n[i])+E)i=j;return n[i]<0?mul(n,-1):n}
function center(v){return v.reduce((s,p)=>add(s,mul(p,1/v.length)),[0,0,0])}
function bary(point,poly,key,out){
 for(let j=1;j<poly.length-1;j++){const a=poly[0],b=poly[j],c=poly[j+1],v=sub(b[key],a[key]),w=sub(c[key],a[key]),q=sub(point,a[key]),vv=dot(v,v),ww=dot(w,w),vw=dot(v,w),det=vv*ww-vw*vw;if(Math.abs(det)<1e-15)continue;const x=(dot(q,v)*ww-dot(q,w)*vw)/det,y=(dot(q,w)*vv-dot(q,v)*vw)/det;if(x>=-1e-6&&y>=-1e-6&&x+y<=1+1e-6)return add(a[out],add(mul(sub(b[out],a[out]),x),mul(sub(c[out],a[out]),y)))}
 return null
}
function intersection(a,b,n){
 let p=a.v.slice();const c=center(b.v);
 for(let j=0;j<b.v.length&&p.length;j++){const x=b.v[j],y=b.v[(j+1)%b.v.length],edge=cross(n,sub(y,x));if(Math.hypot(...edge)<E)continue;const s=dot(edge,sub(c,x))>=0?1:-1,dist=v=>s*dot(edge,sub(v,x));const out=[];for(let i=0;i<p.length;i++){const A=p[i],B=p[(i+1)%p.length],da=dist(A),db=dist(B);if(da>=-E)out.push(A);if((da>E&&db< -E)||(da< -E&&db>E))out.push(add(A,mul(sub(B,A),da/(da-db))))}p=out}
 return p.length>=3&&polygonArea(p)>E?p:null
}
function graph(n,edges){
 const out=Array.from({length:n},()=>[]),ind=Array(n).fill(0),rank=Array(n).fill(0);for(const [a,b] of edges){out[a].push(b);ind[b]++}
 const todo=ind.map((v,i)=>v===0?i:-1).filter(i=>i>=0);let seen=0;while(todo.length){const a=todo.shift();seen++;for(const b of out[a]){rank[b]=Math.max(rank[b],rank[a]+1);if(--ind[b]===0)todo.push(b)}}
 return {rank,cycle:seen!==n}
}
export function auditLayers(compiled){
 const snapshots=[];let prior=null;
 for(let k=0;k<compiled.records.length;k++){
  const end=compiled.sample(k,1),near=compiled.sample(k,.999,{splitStart:true}),start=compiled.sample(k,0,{splitStart:true}),before=compiled.sample(k,0);
  const parents=start.map(f=>{const uv=center(f.vertices.map(v=>v.uv));return before.findIndex(p=>p.sheet===f.sheet&&bary(uv,p.vertices,"uv","p")!==null)});
  const edges=[],unresolved=[],declaredConflicts=[];let approach=0,inherited=0,overlapPairs=0;
  for(let i=0;i<end.length;i++)for(let j=i+1;j<end.length;j++){
   const a=end[i],b=end[j];if(classifyFaces(a,b)!=="coplanar-overlap")continue;overlapPairs++;const n=canonical(a.normal),poly=intersection(a,b,n);
   if(!poly){unresolved.push({faces:[i,j],reason:"overlap polygon unavailable"});continue}
   const p=center(poly),ua=bary(p,a.vertices,"p","uv"),ub=bary(p,b.vertices,"p","uv");if(!ua||!ub){unresolved.push({faces:[i,j],reason:"material mapping failed"});continue}
   const pa=bary(ua,near[i].vertices,"uv","p"),pb=bary(ub,near[j].vertices,"uv","p");if(!pa||!pb){unresolved.push({faces:[i,j],reason:"approach mapping failed"});continue}
   let d=dot(sub(pb,pa),n),source="approach";
   if(Math.abs(d)>1e-7)approach++;
   else{
    const x=parents[i],y=parents[j],old=prior?.edges.find(e=>e.from===x&&e.to===y||e.from===y&&e.to===x);
    if(old&&start[i].action===start[j].action){
     const previousNormal=canonical(before[x].normal),orient=dot(previousNormal,start[i].normal)*dot(n,a.normal);
     d=(old.from===x?1:-1)*Math.sign(orient);source="inherited";inherited++;
    }else{unresolved.push({faces:[i,j],reason:"simultaneous coplanar arrival or missing prior order"});continue}
   }
   const from=d>0?i:j,to=d>0?j:i;edges.push({from,to,normal:n,source});
   const ref=a.stackNormal||[0,1,0],refB=b.stackNormal||[0,1,0];
   if(Math.abs(dot(ref,n))>.95&&dot(ref,refB)>.95){const declared=(b.layer-a.layer)*Math.sign(dot(ref,n));if(declared*d<0)declaredConflicts.push({faces:[i,j],expected:[from,to]})}
  }
  const g=graph(end.length,edges.map(e=>[e.from,e.to]));
  const result={step:k+1,faceCount:end.length,overlapPairs,approach,inherited,edges,unresolved,declaredConflicts,cycle:g.cycle,ranks:g.rank,depthBound:Math.max(1,...g.rank.map(r=>r+1))};
  snapshots.push(result);prior=result;
 }
 return {method:"coplanar-contact-approach-and-inherited-order",snapshots,overlapPairs:snapshots.reduce((s,x)=>s+x.overlapPairs,0),unresolved:snapshots.reduce((s,x)=>s+x.unresolved.length,0),declaredConflicts:snapshots.reduce((s,x)=>s+x.declaredConflicts.length,0),cycles:snapshots.filter(x=>x.cycle).length,passed:snapshots.every(x=>!x.cycle&&!x.unresolved.length&&!x.declaredConflicts.length)}
}
export function thicknessEstimate(compiled,report=auditLayers(compiled)){
 const materials=compiled.recipe.sheets.map(s=>s.material),known=materials.every(m=>Number.isFinite(m.thicknessMm)&&m.thicknessMm>0);const max=known?Math.max(...materials.map(m=>m.thicknessMm)):null;
 return {method:"rank-chain-nominal-thickness-bound",assumed:materials.some(m=>m.thicknessAssumed===true),thicknessMm:materials.map(m=>m.thicknessMm??null),steps:report.snapshots.map(s=>({step:s.step,chainLayers:s.depthBound,nominalChainMm:max===null?null:s.depthBound*max,orderResolved:!s.cycle&&!s.unresolved.length&&!s.declaredConflicts.length})),limitations:["Rank chains are not measured local stack thickness.","No finite thickness hinge deformation or collision response."]}
}
// Kahn painter ordering: enforce confirmed overlap relations, depth only breaks ties.
export function orderLayerFaces(faces,snapshot,eye,fallback){
 if(!snapshot||snapshot.cycle||snapshot.faceCount!==faces.length)return [...faces].sort(fallback);
 const n=faces.length,out=Array.from({length:n},()=>[]),ind=Array(n).fill(0);
 for(const e of snapshot.edges){const [a,b]=dot(e.normal,eye)>=0?[e.from,e.to]:[e.to,e.from];out[a].push(b);ind[b]++}
 const todo=ind.map((v,i)=>v===0?i:-1).filter(i=>i>=0),ordered=[];
 while(todo.length){todo.sort((a,b)=>fallback(faces[a],faces[b])||a-b);const a=todo.shift();ordered.push(faces[a]);for(const b of out[a])if(--ind[b]===0)todo.push(b)}
 return ordered.length===n?ordered:[...faces].sort(fallback)
}
