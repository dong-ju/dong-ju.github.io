// Original engineering candidate: parallel wing hinges, symmetric dihedral.
const W=210/297,H=1,K=Math.SQRT2-1,B=.12,PI=Math.PI,E=1e-9;
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{let l=Math.hypot(...a);return a.map(x=>x/l)};
const rotate=(p,o,d,a)=>{let v=sub(p,o),q=cross(d,v),c=Math.cos(a),s=Math.sin(a),k=dot(d,v)*(1-c);return v.map((x,i)=>o[i]+x*c+q[i]*s+d[i]*k)};
const clip=(poly,f,sign)=>{let out=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],x=f(a)*sign,y=f(b)*sign;if(x>=-E)out.push(a);if(x*y< -E*E)out.push(a.map((v,j)=>v+(b[j]-v)*x/(x-y)))}return out};
const area=vs=>{let a=0;for(let i=1;i<vs.length-1;i++)a+=Math.hypot(...cross(sub(vs[i],vs[0]),sub(vs[i+1],vs[0])))/2;return a};
const defs=[[-1,1],[1,1],[-1,K],[1,K]];
const axis=(s,k)=>unit([s*k,0,1]);
const orig=[{s:-1,ops:[],v:[[-W,0,0],[-W,0,2],[0,0,2],[0,0,0]]},{s:1,ops:[],v:[[0,0,0],[0,0,2],[W,0,2],[W,0,0]]}];
const split=(f,fn,tag)=>{let a=clip(f.v,fn,1),b=clip(f.v,fn,-1);return [...(area(b)>E?[{...f,v:b}]:[]),...(area(a)>E?[tag({...f,v:a})]:[])]};
function transform(p,f,stage,u){let v=[...p],a=i=>stage>i?1:stage===i?u:0;for(let i=0;i<4;i++)if(f.ops.includes(i)){let [s,k]=defs[i];v=rotate(v,[0,0,0],axis(s,k),s*PI*a(i+2))}if(f.wing)v=rotate(v,[f.s*B,0,0],[0,0,1],-f.s*85*PI/180*a(f.s===-1?7:8));v=rotate(v,[0,0,0],[0,0,1],f.s*PI/2*a(6));return v}
let parts=orig;for(let i=0;i<4;i++){let [s,k]=defs[i];parts=parts.flatMap(f=>f.s!==s?[f]:split(f,p=>{let v=transform(p,f,i+2,0);return s*v[0]-k*v[2]},f=>({...f,ops:[...f.ops,i]})))}
parts=parts.flatMap(f=>split(f,p=>f.s*transform(p,f,6,0)[0]-B,f=>({...f,wing:true})));
export const design={id:"parallel-dart",ko:"평행 날개 다트 비행기",en:"Parallel-wing dart",steps:9,materials:"A4 80g/㎡ 종이 한 장",goal:"접힌 두꺼운 앞부분, 평행 날개 접기선과 약 5도 상반각을 적용한 무접착 활공 후보. 비행 성능은 실측 전."};
export const labels=[["가운데 반 접기","Fold the center"],["가운데 펼치기","Unfold"],["왼쪽 모서리 접기","Fold left corner"],["오른쪽 모서리 접기","Fold right corner"],["왼쪽을 한 번 더 접기","Narrow left side"],["오른쪽을 한 번 더 접기","Narrow right side"],["몸체를 세우기","Close the fuselage"],["왼쪽 날개 펼치기","Open left wing"],["오른쪽 날개 펼치기","Open right wing"]];
export function mesh(stage,u){return (stage<2?orig:parts).map((f,i)=>({f,i,v:f.v.map(p=>stage<2?(f.s===1?rotate(p,[0,0,0],[0,0,1],PI*(stage===0?u:1-u)):[...p]):transform(p,f,stage,u))}))}
const num=n=>+n.toFixed(5),pts=v=>v.map(p=>p.map(num).join(",")).join(" ");
const front="#528EB5",back="#F5E6CD";
// Render only creases which exist at the current step. The fixed simulation mesh is
// deliberately NOT used for visible polygon outlines: it contains future wing cuts.
function visibleParts(stage,u){
 if(stage<2)return orig;
 let stack=orig.map(f=>({...f,wing:false}));
 for(let i=0;i<4;i++){
  if(stage<i+2||(stage===i+2&&u<1e-6))break;
  const [side,k]=defs[i],stay=[],moving=[];
  for(const f of stack){
   if(f.s!==side){stay.push(f);continue}
   const fn=p=>side*transform(p,f,i+2,0)[0]-k*transform(p,f,i+2,0)[2];
   const a=clip(f.v,fn,1),b=clip(f.v,fn,-1);
   if(area(b)>E)stay.push({...f,v:b});
   if(area(a)>E)moving.push({...f,v:a,ops:[...f.ops,i]});
  }
  stack=[...stay,...moving.reverse()];
 }
 for(const side of [-1,1]){
  const k=side===-1?7:8;
  if(stage<k||(stage===k&&u<1e-6))continue;
  stack=stack.flatMap(f=>f.s!==side?[f]:split(f,p=>side*transform(p,f,6,0)[0]-B,g=>({...g,wing:true})));
 }
 return stack;
}
function visibleMesh(stage,u){
 const f=visibleParts(stage,u);
 return f.map((q,i)=>{
  const v=q.v.map(p=>stage<2?(q.s===1?rotate(p,[0,0,0],[0,0,1],PI*(stage===0?u:1-u)):[...p]):transform(p,q,stage,u));
  const normal=unit(v.reduce((n,p,j)=>{const c=cross(p,v[(j+1)%v.length]);return n.map((x,k)=>x+c[k])},[0,0,0]));
  let top=[0,1,0];const phase=k=>stage>k?1:stage===k?u:0;
  if(q.wing)top=rotate(top,[0,0,0],[0,0,1],-q.s*85*PI/180*phase(q.s===-1?7:8));
  top=rotate(top,[0,0,0],[0,0,1],q.s*PI/2*phase(6));
  return {f:q,i,v,normal,top};
 });
}
export function scene(stage,u,{az=0,el=1.15}={}){
 let m=visibleMesh(stage,u),r=[Math.cos(az),0,-Math.sin(az)],eye=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],up=cross(eye,r),all=m.flatMap(q=>q.v),raw=all.map(v=>[dot(v,r),dot(v,up)]),lo=[0,1].map(i=>Math.min(...raw.map(v=>v[i]))),hi=[0,1].map(i=>Math.max(...raw.map(v=>v[i]))),scale=110,pr=v=>[240+(dot(v,r)-(lo[0]+hi[0])/2)*scale,155-(dot(v,up)-(lo[1]+hi[1])/2)*scale];
 const depth=q=>q.v.reduce((s,v)=>s+dot(v,eye),0)/q.v.length;
 const samePlane=(a,b)=>Math.abs(dot(a.normal,b.normal))>1-1e-7&&Math.abs(dot(a.normal,sub(b.v[0],a.v[0])))<1e-7;
 const order=(a,b)=>{
  if(samePlane(a,b)){
   if(stage>=6&&a.f.s!==b.f.s&&Math.abs(a.normal[0])>.95&&Math.abs(b.normal[0])>.95)return (a.f.s-b.f.s)*(eye[0]>=0?1:-1);
   if(stage<2&&a.f.s!==b.f.s)return a.f.s-b.f.s;
   return (a.i-b.i)*(dot(a.top,eye)>=0?1:-1);
  }
  return depth(a)-depth(b)||a.i-b.i;
 };
 let body="";
 for(const q of [...m].sort(order)){
  let facing=dot(q.normal,eye),color=facing>=0?front:back,p=q.v.map(pr);
  // One flat material color per side, lighting only. No printed artwork or future hinge edges.
  let fill=color,shade=.035+.16*(1-Math.abs(facing));
  body+='<polygon points="'+pts(p)+'" fill="'+fill+'" stroke="'+fill+'" stroke-width=".36" stroke-linejoin="round"/>';
  body+='<polygon points="'+pts(p)+'" fill="#142f3b" opacity="'+num(shade)+'"/>';
  for(let j=0;j<q.v.length;j++){
   const k=(j+1)%q.v.length,A=q.f.v[j],C=q.f.v[k];
   const center=Math.abs(A[0])<1e-8&&Math.abs(C[0])<1e-8;
   if(center&&stage===0&&u<.01)continue;
   body+='<path d="M'+p[j].map(num).join(",")+'L'+p[k].map(num).join(",")+'" fill="none" stroke="#344c55" stroke-opacity="'+(center&&stage===1?.38:.52)+'" stroke-width=".85" stroke-linecap="round"/>';
  }
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 310"><rect width="480" height="310" fill="#e4eceb"/>'+body+'</svg>';
}
export function paperSVG(isFront){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm"><rect width="210" height="297" fill="'+(isFront?front:back)+'"/></svg>'}
