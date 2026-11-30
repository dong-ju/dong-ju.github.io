import {validateHullMechanism,hullPoint} from "./hull-mechanism.js";
import {validatePocketMechanism,pocketPoint} from "./pocket-mechanism.js";
// Deterministic rigid-sheet kinematics. Units are chosen by the recipe.
// No rendering, UI, craft-specific names or external dependencies.
// The world-space hinge is evaluated once at the beginning of each command.
const E=1e-9,PI=Math.PI;
export const sub=(a,b)=>a.map((x,i)=>x-b[i]);
export const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const unit=a=>{let l=Math.hypot(...a);if(l<E)throw Error("zero axis");return a.map(x=>x/l)};
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export function rotate(p,o,d,a){const v=sub(p,o),q=cross(d,v),c=Math.cos(a),s=Math.sin(a),k=dot(d,v)*(1-c);return v.map((x,i)=>o[i]+x*c+q[i]*s+d[i]*k)}
export function polygonArea(v){let a=0;for(let i=1;i<v.length-1;i++)a+=Math.hypot(...cross(sub(v[i],v[0]),sub(v[i+1],v[0])))/2;return a}
const normal=v=>unit(v.reduce((n,p,i)=>{const c=cross(p,v[(i+1)%v.length]);return n.map((x,j)=>x+c[j])},[0,0,0]));
const area=f=>polygonArea(f.vertices.map(v=>v.p));
const match=(tags,selector)=>Object.entries(selector||{}).every(([k,v])=>tags[k]===v);
function cut(face,plane,sign){
 const d=v=>sign*(dot(plane.normal,v.p)-plane.offset),vertices=[];
 for(let i=0;i<face.vertices.length;i++){let a=face.vertices[i],b=face.vertices[(i+1)%face.vertices.length],x=d(a),y=d(b);if(x>=-E)vertices.push(a);if(x*y< -E*E){let t=x/(x-y);vertices.push({p:mix(a.p,b.p,t),uv:mix(a.uv,b.uv,t)})}}
 const out=vertices.filter((v,i)=>i===0||Math.hypot(...sub(v.p,vertices[i-1].p))>E);if(out.length>1&&Math.hypot(...sub(out[0].p,out.at(-1).p))<E)out.pop();
 return {...face,vertices:out}
}
// A chain is specified root-to-tip in the step-start world frame.
// Applying distal joints first and then their ancestors transports the hinge with the paper.
function validateJoint(a){
 if(!Array.isArray(a.axis)||a.axis.length!==2||a.axis.some(v=>!Array.isArray(v)||v.length!==3||v.some(x=>!Number.isFinite(x)))||!Number.isFinite(a.degrees)||Math.abs(a.degrees)>360)throw Error("invalid hinge");
 if(a.law!==undefined){const l=a.law;if(a.curve!==undefined||l.kind!=="symmetric-reverse"||!Number.isFinite(l.cos)||Math.abs(l.cos)<.1||Math.abs(l.cos)>=1||![-1,1].includes(l.side)||Math.abs(a.degrees+l.side*Math.sign(l.cos)*180)>1e-8)throw Error("invalid reverse fold law")}
 if(a.curve!==undefined){const c=a.curve;if(!Array.isArray(c)||c.length<2||c.length>1025||c.some((v,i)=>!Array.isArray(v)||v.length!==2||!v.every(Number.isFinite)||Math.abs(v[1])>360||(i>0&&v[0]<=c[i-1][0]))||c[0][0]!==0||Math.abs(c[0][1])>1e-9||c.at(-1)[0]!==1||Math.abs(c.at(-1)[1]-a.degrees)>1e-8)throw Error("invalid joint trajectory")}
 return {...a,o:a.axis[0],d:unit(sub(a.axis[1],a.axis[0]))}
}
function validateAction(a){
 if(a.translate!==undefined){if(a.axis||a.joints||a.plane||a.mechanism||a.degrees!==undefined||!Array.isArray(a.translate)||a.translate.length!==3||!a.translate.every(Number.isFinite)||Math.hypot(...a.translate)<E)throw Error("invalid translation");return a}
 if(a.mechanism){if(a.axis||a.joints||a.plane||a.degrees!==undefined)throw Error("mixed mechanism action");return {...a,mechanism:a.mechanism.kind==="gusset-hull"?validateHullMechanism(a.mechanism):validatePocketMechanism(a.mechanism)}}
 const chain=a.joints!==undefined;
 if(chain&&(!Array.isArray(a.joints)||!a.joints.length||a.joints.length>16||a.plane||a.axis!==undefined||a.degrees!==undefined))throw Error("invalid linked hinge command");
 const joints=chain?a.joints.map(validateJoint):[validateJoint(a)];
 const {o,d}=joints[0];
 if(a.plane){if(a.plane.normal.length!==3||!Number.isFinite(a.plane.offset)||a.plane.normal.some(x=>!Number.isFinite(x))||Math.hypot(...a.plane.normal)<E)throw Error("invalid cut plane");if(Math.abs(dot(a.plane.normal,d))>1e-7||Math.abs(dot(a.plane.normal,o)-a.plane.offset)>1e-7)throw Error("hinge not on cut plane")}
 if(a.stackReference!==undefined&&(!Array.isArray(a.stackReference)||a.stackReference.length!==3||!a.stackReference.every(Number.isFinite)||Math.hypot(...a.stackReference)<E))throw Error("invalid stack reference");
 return {...a,o,d,joints}
}
const jointTravel=j=>j.curve?j.curve.slice(1).reduce((s,v,i)=>s+Math.abs(v[1]-j.curve[i][1]),0):Math.abs(j.degrees);
export function angularTravel(a){if(a.translate)return 0;if(a.mechanism)return 360*Math.abs(a.mechanism.to-a.mechanism.from);return a.joints?a.joints.reduce((s,j)=>s+jointTravel(j),0):jointTravel(a)}
export function jointAngle(j,t){if(j.law){const {cos,side}=j.law;return t>=1?j.degrees:t<=0?0:-side*2*Math.atan(Math.tan(Math.PI/2*t)/cos)*180/PI}if(!j.curve)return j.degrees*t;const c=j.curve;if(t<=0)return c[0][1];if(t>=1)return c.at(-1)[1];let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m][0]<=t)lo=m;else hi=m}const [a,x]=c[lo],[b,y]=c[hi];return x+(y-x)*(t-a)/(b-a)}

function pose(face,a,t){
 if(!a)return face;
 if(a.translate)return {...face,vertices:face.vertices.map(v=>({uv:v.uv,p:v.p.map((x,i)=>x+a.translate[i]*t)}))};
 if(a.mechanism){const m=a.mechanism,vertices=face.vertices.map(v=>({uv:v.uv,p:m.kind==="gusset-hull"?hullPoint(v.uv,m,t):pocketPoint(v.uv,m,t)}));const n=normal(vertices.map(v=>v.p));return {...face,vertices,top:n,stackNormal:m.kind==="squash"?[0,1,0]:[0,0,1]}}
 const transform=(p,vector=false)=>{let v=p;for(let i=a.joints.length-1;i>=0;i--){const j=a.joints[i];v=rotate(v,vector?[0,0,0]:j.o,j.d,jointAngle(j,t)*PI/180)}return v};
 return {...face,vertices:face.vertices.map(v=>({uv:v.uv,p:transform(v.p)})),top:transform(face.top,true),stackNormal:a.rotateStackNormal?transform(a.stackReference?unit(a.stackReference):face.stackNormal,true):face.stackNormal}
}
export function compileRecipe(recipe){
 if(!recipe.sheets?.length||!recipe.steps?.length)throw Error("empty recipe");
 let state=recipe.sheets.flatMap((sheet,si)=>sheet.regions.map((r,ri)=>({sheet:si,tags:{...r.tags},vertices:r.vertices.map(p=>({p:[...p],uv:[...p]})),top:[...(sheet.up||[0,1,0])],stackNormal:[...(sheet.up||[0,1,0])],material:sheet.material,history:[],layer:ri})));
 const initialArea=state.reduce((n,f)=>n+area(f),0);
 const records=[];
 for(let k=0;k<recipe.steps.length;k++){
  const step=recipe.steps[k],actions=step.actions.map(validateAction),before=state,stay=[],groups=actions.map(()=>[]);
  if(!actions.length)throw Error("empty step "+k);
  for(const f of before){
   const hits=actions.map((a,i)=>match(f.tags,a.select)?i:-1).filter(i=>i>=0);
   if(hits.length>1)throw Error("ambiguous concurrent selector "+k);
   if(!hits.length){stay.push(f);continue}
   const i=hits[0],a=actions[i],m=a.plane?cut(f,a.plane,1):f,b=a.plane?cut(f,a.plane,-1):null;
   if(b&&area(b)>E)stay.push(b);
   if(area(m)>E)groups[i].push({...m,tags:{...m.tags,...a.tag},history:[...m.history,{step:k,action:i}]});
  }
  if(groups.some(g=>!g.length))throw Error("no moving area at step "+k);
  // Translation moves a complete separate sheet; never detach a connected flap.
  for(let i=0;i<actions.length;i++)if(actions[i].translate){const sheets=new Set(groups[i].map(f=>f.sheet));for(const sheet of sheets)if(groups[i].filter(f=>f.sheet===sheet).length!==before.filter(f=>f.sheet===sheet).length)throw Error("translation must move whole sheet") }
  const bottom=[],top=[];
  // Explicit stacking rule: reversing a flat-folded packet preserves physical layer order.
  for(let i=0;i<actions.length;i++){const a=actions[i],g=groups[i].map(f=>({face:f,action:a,index:i}));if(a.reverseOrder)g.reverse();(a.stack==="bottom"?bottom:top).push(...g)}
  const packets=[...bottom,...stay.map(face=>({face,action:null,index:-1})),...top];
  state=packets.map(({face,action},layer)=>({...pose(face,action,1),layer}));
  const total=state.reduce((n,f)=>n+area(f),0);
  if(Math.abs(total-initialArea)>1e-7*Math.max(1,initialArea))throw Error("paper area changed "+k);
  records.push({before,packets,after:state,step});
 }
 function sample(k,u,{splitStart=false}={}){
  if(!Number.isInteger(k)||k<0||k>=records.length||!Number.isFinite(u))throw Error("invalid sample");
  const r=records[k],t=Math.min(1,Math.max(0,u));
  const faces=t<E&&!splitStart?r.before.map(f=>({face:f,action:null,index:-1})):r.packets;
  return faces.map(({face,action,index},layer)=>{const f=pose(face,action,t),v=f.vertices.map(v=>v.p);return {...f,layer,v,normal:normal(v),moving:index>=0,action:index}});
 }
 const compiled={recipe,initialArea,records,sample};
 // Linked commands are admitted only after a sampled material continuity audit.
 if(recipe.steps.some(s=>s.actions.some(a=>a.joints||a.mechanism))){const report=auditRecipe(compiled,Array.from({length:33},(_,i)=>i/32));if(!report.passed)throw Error("linked hinge constraint failed: "+JSON.stringify(report))}
 return compiled
}
// An audit checks local rigidity, area conservation and step continuity in material coordinates.
// It does NOT claim collision-free rigid origami, thickness, elasticity or functional performance.
export function auditRecipe(compiled,phases=[0,.125,.25,.5,.75,.875,1]){
 let maxAreaError=0,maxEdgeError=0,maxTransitionError=0,maxSeamError=0,sharedPoints=0,frames=0,missing=0;
 const cross2=(a,b)=>a[0]*b[2]-a[2]*b[0];
 function materialPoint(faces,p,sheet){for(const f of faces.filter(q=>q.sheet===sheet))for(let i=1;i<f.vertices.length-1;i++){let [a,b,c]=[f.vertices[0],f.vertices[i],f.vertices[i+1]],v=sub(b.uv,a.uv),w=sub(c.uv,a.uv),q=sub(p,a.uv),det=cross2(v,w);if(Math.abs(det)<E)continue;let x=cross2(q,w)/det,y=cross2(v,q)/det;if(x>=-1e-7&&y>=-1e-7&&x+y<=1+1e-7)return a.p.map((z,j)=>z+x*(b.p[j]-z)+y*(c.p[j]-z))}return null}
 for(let k=0;k<compiled.records.length;k++){
  for(const u of phases){const f=compiled.sample(k,u);frames++;maxAreaError=Math.max(maxAreaError,Math.abs(f.reduce((a,q)=>a+polygonArea(q.v),0)-compiled.initialArea));for(let a=0;a<f.length;a++)for(let b=a+1;b<f.length;b++)if(f[a].sheet===f[b].sheet){for(const [p,q] of [[f[a],f[b]],[f[b],f[a]]])for(const v of p.vertices)for(let j=0;j<q.vertices.length;j++){const x=q.vertices[j],y=q.vertices[(j+1)%q.vertices.length],d=sub(y.uv,x.uv),l=dot(d,d);if(l<E)continue;const t=dot(sub(v.uv,x.uv),d)/l;if(t< -E||t>1+E)continue;const uv=mix(x.uv,y.uv,t);if(Math.hypot(...sub(v.uv,uv))<1e-7){sharedPoints++;maxSeamError=Math.max(maxSeamError,Math.hypot(...sub(v.p,mix(x.p,y.p,t))))}}} for(const q of f)for(let i=0;i<q.vertices.length;i++){let a=q.vertices[i],b=q.vertices[(i+1)%q.vertices.length];maxEdgeError=Math.max(maxEdgeError,Math.abs(Math.hypot(...sub(a.p,b.p))-Math.hypot(...sub(a.uv,b.uv))))}}
  if(k+1<compiled.records.length){const a=compiled.sample(k,1),b=compiled.sample(k+1,0);for(const f of a){const q=f.vertices.reduce((p,v)=>p.map((x,i)=>x+v.uv[i]/f.vertices.length),[0,0,0]),p=materialPoint(a,q,f.sheet),r=materialPoint(b,q,f.sheet);if(!p||!r)missing++;else maxTransitionError=Math.max(maxTransitionError,Math.hypot(...sub(p,r)))}}
 }
 return {frames,maxAreaError,maxEdgeError,maxTransitionError,maxSeamError,sharedPoints,missing,passed:!missing&&Math.max(maxAreaError,maxEdgeError,maxTransitionError,maxSeamError)<1e-7}
}
