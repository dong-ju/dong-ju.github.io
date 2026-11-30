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

// Presentation is driven by the physical action, not by the completed silhouette.
// Camera stays fixed during a fold; all phases share one framing rectangle.
export const presentation=[
 {kind:"crease-fold",focus:"right-half",view:"overhead-oblique",fixed:"left-half",target:"left edge"},
 {kind:"unfold",focus:"right-half",view:"overhead-oblique",fixed:"left-half",target:"original sheet"},
 {kind:"align-corner",focus:"left-corner",view:"overhead-oblique",fixed:"sheet",target:"center crease"},
 {kind:"align-corner",focus:"right-corner",view:"overhead-oblique",fixed:"sheet",target:"center crease"},
 {kind:"fold-layer-stack",focus:"left-nose",view:"overhead-oblique",fixed:"body",target:"center crease"},
 {kind:"fold-layer-stack",focus:"right-nose",view:"overhead-oblique",fixed:"body",target:"center crease"},
 {kind:"close-body",focus:"both-halves",view:"side-oblique",fixed:"center hinge",target:"matching halves"},
 {kind:"open-wing",focus:"left-wing",view:"side-oblique",fixed:"fuselage",target:"left wing hinge"},
 {kind:"open-wing",focus:"right-wing",view:"side-oblique",fixed:"fuselage",target:"right wing hinge"}
];
const samplePhases=[0,.125,.25,.375,.5,.625,.75,.875,1];
const movingFace=(q,k)=>k<2?q.f.s===1:k<6?q.f.ops.includes(k-2):k===6?true:!!q.f.wing&&q.f.s===(k===7?-1:1);
function cameraBasis(az,el){const r=[Math.cos(az),0,-Math.sin(az)],eye=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)];return {r,eye,up:cross(eye,r)}}
const samples=presentation.map((_,k)=>samplePhases.map(u=>visibleMesh(k,u)));
function viewQuality(k,cam){
 const {r,up,eye}=cameraBasis(cam.az,cam.el);
 let worst=1,mean=0,travel=0,areaSeen=0;
 const areaView=(qs)=>qs.reduce((a,q)=>a+area(q.v)*Math.abs(dot(q.normal,eye)),0)/Math.max(E,qs.reduce((a,q)=>a+area(q.v),0));
 for(let i=0;i<samples[k].length;i++){
  const qs=samples[k][i],moving=qs.filter(q=>movingFace(q,k)),fixed=qs.filter(q=>!movingFace(q,k));
  let m=areaView(moving.length?moving:qs),f=areaView(fixed.length?fixed:qs);
  // A fold naturally passes through an edge-on phase; evaluate its reference surface as well.
  const v=.6*m+.4*f;worst=Math.min(worst,v);mean+=v/samples[k].length;
 }
 // Distinguish physical motion from camera motion by testing projected material displacement.
 
 for(const f of visibleParts(k,1).filter(q=>movingFace({f:q},k))){
  for(const p of f.v){
   const at=u=>k<2?(f.s===1?rotate(p,[0,0,0],[0,0,1],PI*(k===0?u:1-u)):p):transform(p,f,k,u);
   const a=at(0),b=at(.5),c=at(1);
   for(const v of [sub(b,a),sub(c,b)]){travel+=Math.hypot(dot(v,r),dot(v,up));areaSeen+=Math.hypot(...v)}
  }
 }
 const motion=areaSeen>1e-9?travel/areaSeen:0;
 return {worst,mean,motion,score:.42*worst+.33*mean+.25*motion}
}
export const stepCameras=presentation.map((p,k)=>{
 const a=p.view==="overhead-oblique"?[-.16,0,.16]:k===8?[.35,.5,.7,.9]:[.75,.95,1.1,1.3];
 const b=p.view==="overhead-oblique"?[1.06,1.16,1.26]:[.48,.64,.8,.96];
 const list=a.flatMap(az=>b.map(el=>({az,el}))).map(c=>({...c,...viewQuality(k,c)})).sort((a,b)=>b.score-a.score);
 const {az,el}=list[0];return {az,el};
});
export function presentationAudit(k){const camera=stepCameras[k];return {kind:presentation[k].kind,camera,...viewQuality(k,camera)}}
const frameCache=new Map();
function frameBounds(stage,az,el){
 const key=stage+":"+az.toFixed(5)+":"+el.toFixed(5);
 if(frameCache.has(key))return frameCache.get(key);
 const {r,up}=cameraBasis(az,el);
 const raw=samples[stage].flatMap(q=>q.flatMap(f=>f.v.map(v=>[dot(v,r),dot(v,up)])));
 const lo=[0,1].map(i=>Math.min(...raw.map(v=>v[i]))),hi=[0,1].map(i=>Math.max(...raw.map(v=>v[i])));
 const center=lo.map((n,i)=>(n+hi[i])/2),scale=Math.min(110,420/Math.max(.01,hi[0]-lo[0]),260/Math.max(.01,hi[1]-lo[1]));
 const frame={center,scale};
 if(frameCache.size>128)frameCache.clear();
 frameCache.set(key,frame);return frame
}
export function scene(stage,u,{az=0,el=1.15}={}){
 let m=visibleMesh(stage,u),{r,eye,up}=cameraBasis(az,el),{center,scale}=frameBounds(stage,az,el),pr=v=>[240+(dot(v,r)-center[0])*scale,155-(dot(v,up)-center[1])*scale];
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
