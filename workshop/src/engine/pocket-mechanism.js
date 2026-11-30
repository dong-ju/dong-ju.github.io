// Exact symmetric six-crease waterbomb vertex: shared ray positions preserve rigid sectors.
// The square is centered at the origin in the XZ material plane.
const rays=[[-1,-1],[-1,0],[-1,1],[1,1],[1,0],[1,-1]];
export function pocketRay(i,phase,size=1){
 const [x,z]=rays[i],b=phase*Math.PI/2,s=Math.sin(b),c=Math.cos(b);
 return z?[size*x,size*s,size*z*c]:[size*x*(1-s*s)/(1+s*s),size*2*s/(1+s*s),0]
}
export function validatePocketMechanism(m){
 if(!["waterbomb","preliminary","squash","petal"].includes(m?.kind)||!Number.isInteger(m.panel)||m.panel<0||m.panel>(["preliminary","petal"].includes(m.kind)?7:m.kind==="squash"?3:5)||!Number.isFinite(m.size)||m.size<=0||![m.from,m.to].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||m.from===m.to)throw Error("invalid pocket mechanism");
 if(m.kind==="petal"&&(!["center","side"].includes(m.piece)||typeof m.front!=="boolean"||typeof m.back!=="boolean"||(m.piece==="center"&&!m.front)))throw Error("invalid petal mechanism");
 return m
}
export function pocketPoint(uv,m,t){
 if(m.kind==="preliminary")return preliminaryPoint(uv,m,t);
 if(m.kind==="squash")return squashPoint(uv,m,t);
 if(m.kind==="petal")return petalPoint(uv,m,t);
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

// Eight-sector preliminary base: rigid ray lengths and adjacent dot products.
// Each material sector is transformed by its two shared rays, never stretched.
const squareRays=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
function preliminaryRays(t,size=1){
 const b=t*Math.PI/4,c=Math.cos(b),s=Math.sin(b),phi=t>=1?0:Math.acos(Math.min(1,Math.tan(b)**2));
 const A=q=>[q*c,s,0],B=q=>[q*c*Math.cos(phi),s,q*c*Math.sin(phi)];
 const C=(q,r)=>{if(t>=1)return [0,Math.SQRT2,0];const a=A(q),b=B(r),d=Math.max(0,a.reduce((n,v,i)=>n+v*b[i],0)),base=a.map((v,i)=>(v+b[i])/(1+d));if(d<1e-14)return base;const n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],k=Math.sign(n[1])*Math.sqrt(2*d/(1+d))/Math.hypot(...n);return base.map((v,i)=>v+k*n[i])};
 return [A(1),C(1,1),B(1),C(-1,1),A(-1),C(-1,-1),B(-1),C(1,-1)].map(v=>v.map(x=>x*size))
}
function preliminaryPoint(uv,m,t){const i=m.panel,j=(i+1)%8,[a,b]=squareRays[i],[c,d]=squareRays[j],x=uv[0]/m.size,z=uv[2]/m.size,det=a*d-b*c,u=(d*x-c*z)/det,v=(a*z-b*x)/det;if(Math.abs(uv[1])>1e-8||u< -1e-8||v< -1e-8||u+v>1+1e-8)throw Error("point outside preliminary sector");const p=preliminaryRays(m.from+(m.to-m.from)*t,m.size);return p[i].map((x,k)=>u*x+v*p[j][k])}
function preliminaryRegions(size=1){return squareRays.map(([x,z],i)=>({tags:{panel:i},vertices:[[0,0,0],[squareRays[(i+1)%8][0]*size,0,squareRays[(i+1)%8][1]*size],[x*size,0,z*size]]}))}
function preliminaryCommand({from=0,to=1,size=1}={}){return {kind:"collapse-preliminary",actions:[7,0,1,2,6,5,4,3].map(panel=>({select:{panel},mechanism:validatePocketMechanism({kind:"preliminary",panel,size,from,to})}))}}

export {preliminaryRegions,preliminaryCommand,preliminaryRays};

// Squash one folded triangular packet: four connected rigid sectors.
// The two shared diagonal endpoints remain fixed while the free corner
// travels from upright to the opposite fixed corner; the two halves spread.
function squashPoint(uv,m,t){
 const x=uv[0]/m.size,z=Math.abs(uv[2])/m.size,theta=(m.from+(m.to-m.from)*t)*Math.PI/2,si=Math.sin(theta),co=Math.cos(theta);
 if(Math.abs(uv[1])>1e-8||x< -1e-8||x+z>1+1e-8||(m.panel<2?uv[2]<-1e-8:uv[2]>1e-8)||(m.panel%2===0?z>x+1e-8:x>z+1e-8))throw Error("point outside squash sector");
 const A=[0,co,si],D=[0,0,1],M=[(m.panel<2?1:-1)*Math.sqrt(si/(2*(1+si))),co/(2*(1+si)),.5],W=m.panel%2===0?[2*z,x-z,0]:[2*x,0,z-x];
 return [0,1,2].map(i=>m.size*(W[0]*M[i]+W[1]*A[i]+W[2]*D[i]))
}

// Petal fold: six rigid moving sectors, exact side-vertex edge constraints.
const petalK=2-Math.SQRT2,petalScale=Math.SQRT1_2;
function petalMaterial(panel){const a=squareRays[panel],b=squareRays[(panel+1)%8],r=panel%2===0?a:b,d=panel%2===0?b:a;return {r,d,sign:[0,1,2,7].includes(panel)?1:-1};}
function petalUV(panel,x,y){const {r,d}=petalMaterial(panel),v=Math.abs(x),w=(y-v)/2;return [v*r[0]+w*d[0],0,v*r[1]+w*d[1]];}
function petalRegions(){return Array.from({length:8},(_,panel)=>{const {sign}=petalMaterial(panel),k=petalK,guide=([1,2,3,4].includes(panel)?"front":"back")+(sign===1?"-right":"-left");return [["top",[[0,0],[sign*k,k],[0,k]]],["center",[[0,k],[sign*k,k],[0,2]]],["side",[[sign*k,k],[sign,1],[0,2]]]].map(([piece,p])=>{let vertices=p.map(([x,y])=>petalUV(panel,x,y));const [a,b,c]=vertices;if((b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])<0)vertices.reverse();return {tags:{panel,piece,guide},vertices}})}).flat();}
function petalPoint(uv,m,t){const {r,d,sign}=petalMaterial(m.panel),k=petalK,det=r[0]*d[1]-r[1]*d[0],x=(uv[0]*d[1]-uv[2]*d[0])/det/m.size,y=x+2*(r[0]*uv[2]-r[1]*uv[0])/det/m.size;
 const theta=(m.from+(m.to-m.from)*t)*Math.PI,h=theta/2,c=Math.cos(h),si=Math.sin(h),q=Math.SQRT2*c/k,u=2*k*q/(1+q*q),zSign=m.back?-1:1;
 const A=[sign*k,k,0],R=[sign*q*u,k+u*c,zSign*u*si],D=m.front?[0,k+Math.SQRT2*Math.cos(theta),zSign*Math.SQRT2*Math.sin(theta)]:[0,2,0];
 let out;if(m.piece==="center"){out=[sign*x,k+(y-k)*Math.cos(theta),zSign*(y-k)*Math.sin(theta)];}else{const ax=k,ay=k,bx=1,by=1,cx=0,cy=2,den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy),a=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/den,b=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/den;out=A.map((v,i)=>a*v+b*R[i]+(1-a-b)*D[i]);}
 return out.map(v=>v*m.size*petalScale);
}
function petalCommand(back=false){const triples=back?[[7,"side",true],[7,"center",true],[0,"side",false],[6,"side",true],[6,"center",true],[5,"side",false]]:[[1,"side",false],[2,"center",true],[2,"side",true],[4,"side",false],[3,"center",true],[3,"side",true]];return {kind:"petal",actions:triples.map(([panel,piece,front])=>({select:{panel,piece},stack:back?"bottom":"top",mechanism:{kind:"petal",panel,piece,front,back,size:1,from:0,to:1}}))}}

export {petalRegions,petalCommand};
