// Exact symmetric reverse fold of one four-crease vertex. No cuts or deformation.
import {dot,sub} from "./rigid-fold.js";
export function reverseFoldCommand({creaseSlope,sideTag="side",partTag="part"}){
 if(!Number.isFinite(creaseSlope)||Math.abs(creaseSlope)<.2||Math.abs(creaseSlope)>5)throw Error("invalid reverse-fold geometry");
 const cos=creaseSlope/Math.hypot(1,creaseSlope),mode=cos>0?"inside":"outside";
 const axis=[[0,0,0],[0,0,1]],actions=[];
 for(const side of [-1,1]){
  const root={axis,degrees:side*90},diagonal={axis:[[0,0,0],[side,0,creaseSlope]],degrees:-side*Math.sign(cos)*180,law:{kind:"symmetric-reverse",cos,side}};
  // All final layer references point in +X; they are not the paper face normals.
  actions.push({select:{[sideTag]:side,[partTag]:"body"},joints:[root],rotateStackNormal:true,stackReference:[0,-side,0]},
  {select:{[sideTag]:side,[partTag]:"tip"},joints:[root,diagonal],rotateStackNormal:true,stackReference:[0,side,0]})
 }
 const order=mode==="inside"?[0,1,3,2]:[1,0,2,3];
 return {kind:mode+"-reverse-fold",actions:order.map(i=>actions[i]),mode,creaseSlope};
}
export function auditReverseBranch(compiled,step,{mode,sideTag="side",partTag="part"}){
 let minMargin=Infinity,maxCenterError=0,samples=0;
 for(let i=1;i<128;i++){
  const f=compiled.sample(step,i/128),tips=f.filter(q=>q.tags[partTag]==="tip"),body=f.filter(q=>q.tags[partTag]==="body");
  if(tips.length!==2||body.length!==2)throw Error("reverse audit requires four panels");
  const centers=tips.map(q=>q.vertices.reduce((a,b)=>b.uv[2]>a.uv[2]+1e-8||Math.abs(b.uv[2]-a.uv[2])<1e-8&&Math.abs(b.uv[0])<Math.abs(a.uv[0])?b:a));
  maxCenterError=Math.max(maxCenterError,Math.hypot(...sub(centers[0].p,centers[1].p)));
  for(const t of tips){const side=t.tags[sideTag],b=body.find(q=>q.tags[sideTag]===side),c=centers[tips.indexOf(t)].p,n=b.normal;const exterior=side*n[0]>=0?n:n.map(x=>-x);const d=dot(sub(c,b.v[0]),exterior);minMargin=Math.min(minMargin,mode==="inside"?-d:d)}
  samples++
 }
 return {mode,samples,minMargin,maxCenterError,passed:minMargin> -1e-7&&maxCenterError<1e-7}
}
