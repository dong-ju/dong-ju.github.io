// Exact symmetric six-crease waterbomb vertex: shared ray positions preserve rigid sectors.
// The square is centered at the origin in the XZ material plane.
const rays=[[-1,-1],[-1,0],[-1,1],[1,1],[1,0],[1,-1]];
export function pocketRay(i,phase,size=1){
 const [x,z]=rays[i],b=phase*Math.PI/2,s=Math.sin(b),c=Math.cos(b);
 return z?[size*x,size*s,size*z*c]:[size*x*(1-s*s)/(1+s*s),size*2*s/(1+s*s),0]
}
export function validatePocketMechanism(m){
 if(m?.kind!=="waterbomb"||!Number.isInteger(m.panel)||m.panel<0||m.panel>5||!Number.isFinite(m.size)||m.size<=0||![m.from,m.to].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||m.from===m.to)throw Error("invalid pocket mechanism");
 return m
}
export function pocketPoint(uv,m,t){
 const i=m.panel,j=(i+1)%6,[a,b]=rays[i],[c,d]=rays[j],x=uv[0]/m.size,z=uv[2]/m.size,det=a*d-b*c;
 const u=(d*x-c*z)/det,v=(a*z-b*x)/det;
 if(Math.abs(uv[1])>1e-8||u< -1e-8||v< -1e-8||u+v>1+1e-8)throw Error("point outside pocket sector");
 const p=m.from+(m.to-m.from)*t,A=pocketRay(i,p,m.size),B=pocketRay(j,p,m.size);
 return A.map((x,k)=>u*x+v*B[k])
}
export function pocketRegions(size=1){return rays.map(([x,z],i)=>({tags:{panel:i},vertices:[[0,0,0],[x*size,0,z*size],[rays[(i+1)%6][0]*size,0,rays[(i+1)%6][1]*size]]}))}
export function pocketCommand({from,to,size=1}){
 const kind=to<from?"open-pocket":"squash-waterbomb";
 // Bottom exterior, bottom side sectors, top side sectors, top exterior.
 const order=[5,0,4,1,3,2];
 return {kind,actions:order.map(panel=>({select:{panel},mechanism:validatePocketMechanism({kind:"waterbomb",panel,size,from,to})}))}
}
export function auditPocket(compiled,step,{from,to,size=1}){
 let maxRayError=0,minGap=Infinity,maxGap=0,samples=0;
 for(let i=0;i<=128;i++){const t=i/128,f=compiled.sample(step,t),p=from+(to-from)*t;
  for(const q of f){const panel=q.tags.panel;for(const v of q.vertices)maxRayError=Math.max(maxRayError,Math.hypot(...v.p.map((x,k)=>x-pocketPoint(v.uv,{panel,size,from,to},t)[k])))}
  // Gap between the opposite free corner points, at equal X and height.
  const a=pocketRay(2,p,size),b=pocketRay(0,p,size),gap=Math.hypot(...a.map((x,k)=>x-b[k]));minGap=Math.min(minGap,gap);maxGap=Math.max(maxGap,gap);samples++
 }
 const startGap=2*size*Math.cos(from*Math.PI/2),endGap=2*size*Math.cos(to*Math.PI/2);
 return {samples,maxRayError,startGap,endGap,minGap,maxGap,passed:maxRayError<1e-7&&(to<from?endGap>startGap:endGap<startGap)}
}
