// Shared visual engine for a compiled rigid-sheet recipe. No recipe IDs or fold geometry.
import {auditLayers,orderLayerFaces} from "./layer-audit.js";
import {sub,dot,cross,polygonArea} from "./rigid-fold.js";
const E=1e-9,num=x=>+x.toFixed(5),pts=v=>v.map(p=>p.map(num).join(",")).join(" ");
const phases=[0,.125,.25,.375,.5,.625,.75,.875,1];

// Material topology is not a crease pattern. An internal edge is invisible
// until adjacent material faces actually bend. Remember earned creases in UV
// space so that they survive subsequent unfolding and subdivision.
const edgeE=1e-7;
const edgeMix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function edgeOverlap(a,b,c,d){
 const v=sub(b,a),l=dot(v,v);if(l<edgeE*edgeE)return null;
 const tc=dot(sub(c,a),v)/l,td=dot(sub(d,a),v)/l;
 if(Math.hypot(...sub(c,edgeMix(a,b,tc)))>edgeE||Math.hypot(...sub(d,edgeMix(a,b,td)))>edgeE)return null;
 const lo=Math.max(0,Math.min(tc,td)),hi=Math.min(1,Math.max(tc,td));return hi-lo>edgeE?[lo,hi]:null;
}
function materialEdges(faces){
 const all=faces.flatMap((q,fi)=>q.vertices.map((v,j)=>({fi,j,sheet:q.sheet,a:v.uv,b:q.vertices[(j+1)%q.vertices.length].uv,adj:[]})));
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j];if(a.sheet!==b.sheet||a.fi===b.fi)continue;const ab=edgeOverlap(a.a,a.b,b.a,b.b);if(!ab)continue;const ba=edgeOverlap(b.a,b.b,a.a,a.b);if(!ba)continue;a.adj.push({fi:b.fi,range:ab});b.adj.push({fi:a.fi,range:ba});}
 return all;
}
const bent=(faces,i,j)=>dot(faces[i].normal,faces[j].normal)<1-1e-6;
function earnedCreases(faces,edges){
 const out=[];for(const e of edges)for(const n of e.adj)if(e.fi<n.fi&&bent(faces,e.fi,n.fi))out.push({sheet:e.sheet,a:edgeMix(e.a,e.b,n.range[0]),b:edgeMix(e.a,e.b,n.range[1])});return out;
}
function visibleMaterialEdges(faces,edges,history){
 const result=faces.map(()=>[]);for(const e of edges){
 const old=history.filter(h=>h.sheet===e.sheet).map(h=>edgeOverlap(e.a,e.b,h.a,h.b)).filter(Boolean);
 const cuts=[0,1,...e.adj.flatMap(n=>n.range),...old.flat()].sort((a,b)=>a-b);
 for(let i=1;i<cuts.length;i++){const lo=cuts[i-1],hi=cuts[i];if(hi-lo<edgeE)continue;const mid=(lo+hi)/2,inside=r=>mid>=r[0]-edgeE&&mid<=r[1]+edgeE,adj=e.adj.filter(n=>inside(n.range)),active=adj.some(n=>bent(faces,e.fi,n.fi)),past=old.some(inside);
 if(!adj.length||active||past)result[e.fi].push({j:e.j,lo,hi,kind:!adj.length?"boundary":active?"fold":"crease"});
 }
 }return result;
}
function createCreaseHistory(compiled,samples){
 const layouts=samples.map(qs=>materialEdges(qs[0])),starts=compiled.records.map((_,i)=>materialEdges(compiled.sample(i,0))),history=[[]];
 for(let i=0;i<samples.length;i++){const next=[...history[i]];for(const f of [samples[i][2],samples[i][4],samples[i][6],samples[i][8]])for(const h of earnedCreases(f,layouts[i])){if(!next.some(q=>q.sheet===h.sheet&&((Math.hypot(...sub(q.a,h.a))<edgeE&&Math.hypot(...sub(q.b,h.b))<edgeE)||(Math.hypot(...sub(q.a,h.b))<edgeE&&Math.hypot(...sub(q.b,h.a))<edgeE))))next.push(h);}history.push(next);}
 return {edges:(stage,u,faces)=>visibleMaterialEdges(faces,u<=E?starts[stage]:layouts[stage],u>=1-E?history[stage+1]:history[stage]),history};
}

function basis(az,el){const r=[Math.cos(az),0,-Math.sin(az)],eye=[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)];return {r,eye,up:cross(eye,r)}}
export function createRigidPresentation(compiled,profiles,options={}){
 if(profiles.length!==compiled.records.length)throw Error("presentation length mismatch");
 const layers=auditLayers(compiled);
 const samples=profiles.map((_,i)=>phases.map(u=>compiled.sample(i,u,{splitStart:true})));
 const creaseHistory=createCreaseHistory(compiled,samples);
 function quality(k,cam){
  const {r,eye,up}=basis(cam.az,cam.el);
  const projected=qs=>qs.reduce((a,q)=>a+polygonArea(q.v)*Math.abs(dot(q.normal,eye)),0)/Math.max(E,qs.reduce((a,q)=>a+polygonArea(q.v),0));
  let worst=1,mean=0,travel=0,total=0;
  for(const qs of samples[k]){const m=qs.filter(q=>q.moving),f=qs.filter(q=>!q.moving),v=.6*projected(m.length?m:qs)+.4*projected(f.length?f:qs);worst=Math.min(worst,v);mean+=v/samples[k].length}
  const a=samples[k][0],b=samples[k][4],c=samples[k][8];
  for(let i=0;i<a.length;i++)if(a[i].moving)for(let j=0;j<a[i].v.length;j++)for(const v of [sub(b[i].v[j],a[i].v[j]),sub(c[i].v[j],b[i].v[j])]){travel+=Math.hypot(dot(v,r),dot(v,up));total+=Math.hypot(...v)}
  const motion=total>E?travel/total:0;return {worst,mean,motion,score:.42*worst+.33*mean+.25*motion}
 }
 const stepCameras=profiles.map((p,k)=>{const high=p.view==="overhead-oblique",az=p.cameraRange?.az||(high?[-.16,0,.16]:[.75,.95,1.1,1.3]),el=p.cameraRange?.el||(high?[1.06,1.16,1.26]:[.48,.64,.8,.96]);const ranked=az.flatMap(a=>el.map(e=>({az:a,el:e}))).map(c=>({...c,...quality(k,c)})).sort((a,b)=>b.score-a.score);return {az:ranked[0].az,el:ranked[0].el}});
 const cache=new Map();
 function frameBounds(stage,az,el){const key=stage+":"+az.toFixed(5)+":"+el.toFixed(5);if(cache.has(key))return cache.get(key);const {r,up}=basis(az,el),raw=samples[stage].flatMap(q=>q.flatMap(f=>f.v.map(v=>[dot(v,r),dot(v,up)]))),lo=[0,1].map(i=>Math.min(...raw.map(v=>v[i]))),hi=[0,1].map(i=>Math.max(...raw.map(v=>v[i]))),center=lo.map((n,i)=>(n+hi[i])/2),scale=Math.min(options.maxScale??110,420/Math.max(.01,hi[0]-lo[0]),260/Math.max(.01,hi[1]-lo[1]));const frame={center,scale};if(cache.size>128)cache.clear();cache.set(key,frame);return frame}
 function scene(stage,u,cam=stepCameras[stage]){
  const {az,el}=cam,m=compiled.sample(stage,u),{r,eye,up}=basis(az,el),{center,scale}=frameBounds(stage,az,el),pr=v=>[240+(dot(v,r)-center[0])*scale,155-(dot(v,up)-center[1])*scale];
  const depth=q=>q.v.reduce((s,v)=>s+dot(v,eye),0)/q.v.length;
  const samePlane=(a,b)=>Math.abs(dot(a.normal,b.normal))>1-1e-7&&Math.abs(dot(a.normal,sub(b.v[0],a.v[0])))<1e-7;
  const group=options.stackGroup;
  const order=(a,b)=>{if(samePlane(a,b)){
   if(group&&stage>=group.fromStep&&a.tags[group.tag]!==b.tags[group.tag]&&Math.abs(a.normal[group.axis])>.95&&Math.abs(b.normal[group.axis])>.95)return (a.tags[group.tag]-b.tags[group.tag])*(eye[group.axis]>=0?1:-1);
   const ref=a.stackNormal||[0,1,0];return (a.layer-b.layer)*(dot(ref,eye)>=0?1:-1)
  }return depth(a)-depth(b)||a.layer-b.layer};
  let body="";const visible=creaseHistory.edges(stage,u,m),byFace=new Map(m.map((q,i)=>[q,visible[i]]));
  for(const q of orderLayerFaces(m,u>=1-E?layers.snapshots[stage]:u<=E&&stage>0?layers.snapshots[stage-1]:null,eye,order)){const facing=dot(q.normal,eye),color=facing>=0?q.material.front:q.material.back,p=q.v.map(pr),shade=.035+.16*(1-Math.abs(facing));body+='<polygon points="'+pts(p)+'" fill="'+color+'" stroke="'+color+'" stroke-width=".36" stroke-linejoin="round"/><polygon points="'+pts(p)+'" fill="#142f3b" opacity="'+num(shade)+'"/>';
   for(const e of byFace.get(q)||[]){const j=e.j,k=(j+1)%q.v.length,a=edgeMix(p[j],p[k],e.lo),b=edgeMix(p[j],p[k],e.hi);body+='<path data-edge="'+e.kind+'" d="M'+a.map(num).join(",")+'L'+b.map(num).join(",")+'" fill="none" stroke="#344c55" stroke-opacity="'+(e.kind==="crease"?.32:e.kind==="fold"?.48:.52)+'" stroke-width=".85" stroke-linecap="round"/>'}
  }return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 310"><rect width="480" height="310" fill="#e4eceb"/>'+body+'</svg>'
 }
 return {stepCameras,scene,frameBounds,layerAudit:()=>layers,presentationAudit:k=>({kind:profiles[k].kind,camera:stepCameras[k],...quality(k,stepCameras[k])})}
}
