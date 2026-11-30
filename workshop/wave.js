// One rectangular sheet. Parallel rigid folds, exact shared edge vertices.
// Original geometric study: standing paper screen, no cuts or glue.
export const design={id:"wave-screen",ko:"파동 — 접이식 종이 조형",en:"Wave — folded paper sculpture",width:240,height:120,panels:8,steps:8,foldAngle:Math.PI,openAngle:Math.PI*70/180};
export const stepNames=["첫 주름","두 번째 주름","세 번째 주름","네 번째 주름","다섯 번째 주름","여섯 번째 주름","일곱 번째 주름","주름을 펼쳐 자립시키기"];
const TAU=Math.PI*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
export function angles(step,u){return Array.from({length:7},(_,i)=>{const order=6-i,sign=i%2?-1:1;let a=step===7?mix(design.foldAngle,design.openAngle,u):order<step?design.foldAngle:order===step?design.foldAngle*u:0;return sign*a})}
export function mesh(step,u){let bends=angles(step,u),theta=0,x=0,z=0,out=[];for(let i=0;i<8;i++){let nx=x+30*Math.cos(theta),nz=z+30*Math.sin(theta);out.push({i,v:[[x,0,z],[nx,0,nz],[nx,120,nz],[x,120,z]],theta,creaseLeft:i>0&&((6-(i-1))<step||((6-(i-1))===step&&u>.85)||step===7)});x=nx;z=nz;theta+=bends[i]||0}return out}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const palette=["#315a60","#4c7d7c","#87a79a","#c3cdb7","#e2c788","#c39c62","#6b8b83","#355c62"];
const back=["#ded7c6","#b4c7b7","#ddd6c5","#b4c7b7","#ddd6c5","#b4c7b7","#ddd6c5","#b4c7b7"];
const xy=v=>v.map(n=>Number(n.toFixed(3))).join(",");
export function scene(step,u,{az=.58,el=.42,plain=false,background=true}={}){const faces=mesh(step,u),r=[Math.cos(az),0,-Math.sin(az)],e=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],up=[-Math.sin(az)*Math.sin(el),Math.cos(el),-Math.cos(az)*Math.sin(el)];
const raw=faces.flatMap(f=>f.v).map(p=>[dot(p,r),-dot(p,up)]),min=[0,1].map(j=>Math.min(...raw.map(v=>v[j]))),max=[0,1].map(j=>Math.max(...raw.map(v=>v[j])));
// Fixed scene scale across animation; recenter horizontally using the full model bounds.
let scale=Math.min(340/240,202/120),cx=(min[0]+max[0])/2,cy=(min[1]+max[1])/2;
const p=v=>[240+(dot(v,r)-cx)*scale,155+(-dot(v,up)-cy)*scale];let body="";
for(const f of [...faces].sort((a,b)=>a.v.reduce((s,v)=>s+dot(v,e),0)-b.v.reduce((s,v)=>s+dot(v,e),0)||a.i-b.i)){let n=[-Math.sin(f.theta),0,Math.cos(f.theta)],front=dot(n,e)>=0,light=.73+.27*Math.abs(dot(n,[.45,.15,.88])),q=f.v.map(p),color=plain?"#d9d3bf":(front?palette[f.i]:back[f.i]);let points=q.map(xy).join(" ");body+='<polygon points="'+points+'" fill="'+color+'" stroke="#283d3e" stroke-opacity=".22" stroke-width=".6"/>';
if(!plain&&front){const v=f.v,interp=(a,b,t)=>a.map((x,j)=>mix(x,b[j],t));for(let j of [0.12,.77]){let stripe=[interp(v[0],v[3],j),interp(v[1],v[2],j),interp(v[1],v[2],j+.027),interp(v[0],v[3],j+.027)];body+='<polygon points="'+stripe.map(p).map(xy).join(" ")+'" fill="#f4e6ba" opacity=".65"/>'}}
body+='<polygon points="'+points+'" fill="#142b34" opacity="'+((1-light)*.65).toFixed(3)+'"/>';
if(f.creaseLeft)body+='<path d="M'+xy(q[0])+'L'+xy(q[3])+'" stroke="#203e3e" stroke-opacity=".55" stroke-width="1.1"/>';
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 310"><title>Wave paper sculpture, shared folded geometry</title>'+(background?'<rect width="480" height="310" fill="#e9ede6"/><ellipse cx="240" cy="254" rx="110" ry="9" fill="#263e37" opacity=".08"/>':'')+body+'</svg>'}
export function printSVG(front=true){let cols=front?palette:back;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" width="240mm" height="120mm">'+cols.map((c,i)=>'<rect x="'+(i*30)+'" y="0" width="30" height="120" fill="'+c+'"/>').join("")+(front?'<path d="M0 102.36H240V105.6H0Z M0 24.36H240V27.6H0Z" fill="#f4e6ba" opacity=".65"/>':'')+'</svg>'}
