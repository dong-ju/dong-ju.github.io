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
export function mesh(stage,u){return parts.map((f,i)=>({f,i,v:f.v.map(p=>stage<2?(f.s===1?rotate(p,[0,0,0],[0,0,1],PI*(stage===0?u:1-u)):[...p]):transform(p,f,stage,u))}))}
const num=n=>+n.toFixed(5),pts=v=>v.map(p=>p.map(num).join(",")).join(" ");
const front="#4b87a9",back="#e9d9a9",band="#e6ae51";
export function scene(stage,u,{az=.48,el=.99,plain=false}={}){let m=mesh(stage,u),r=[Math.cos(az),0,-Math.sin(az)],eye=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],up=cross(eye,r),all=m.flatMap(q=>q.v),raw=all.map(v=>[dot(v,r),dot(v,up)]),lo=[0,1].map(i=>Math.min(...raw.map(v=>v[i]))),hi=[0,1].map(i=>Math.max(...raw.map(v=>v[i]))),scale=110,pr=v=>[240+(dot(v,r)-(lo[0]+hi[0])/2)*scale,155-(dot(v,up)-(lo[1]+hi[1])/2)*scale];
let body="";for(let q of [...m].sort((a,b)=>{let d=q=>q.v.reduce((s,v)=>s+dot(v,eye),0)/q.v.length;return d(a)-d(b)||a.i-b.i})){let n=unit(cross(sub(q.v[1],q.v[0]),sub(q.v[2],q.v[0]))),isFront=dot(n,eye)>0,color=plain?"#dedbc9":isFront?front:back,p=q.v.map(pr);body+='<polygon points="'+pts(p)+'" fill="'+color+'" stroke="#344c55" stroke-opacity=".23" stroke-width=".55"/>';if(!plain){let poly=clip(clip(q.f.v,p=>p[2]-1.62,1),p=>1.72-p[2],1);if(poly.length>=3){let v=poly.map(p=>stage<2?(q.f.s===1?rotate(p,[0,0,0],[0,0,1],PI*(stage===0?u:1-u)):p):transform(p,q.f,stage,u));body+='<polygon points="'+pts(v.map(pr))+'" fill="'+band+'"/>'}}body+='<polygon points="'+pts(p)+'" fill="#142f3b" opacity="'+num(.04+.18*(1-Math.abs(dot(n,eye))))+'"/>'}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 310"><rect width="480" height="310" fill="#e4eceb"/>'+body+'</svg>'}
export function paperSVG(isFront){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm"><rect width="210" height="297" fill="'+(isFront?front:back)+'"/><rect y="240.57" width="210" height="14.85" fill="'+band+'"/></svg>'}
