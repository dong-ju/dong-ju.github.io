// Straight insertion into an open, prismatic two-wall folded channel.
// The channel is not a closed pouch or a locking mechanism.
import {dot,sub,unit} from "./rigid-fold.js";
const E=1e-8,finite3=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
export function insertCommand({select,direction,depth,ko="종이를 벌어진 층 사이에 끼우기",en="Slide the paper between the layers"}){
 if(!select||!Object.keys(select).length||!finite3(direction)||!Number.isFinite(depth)||depth<=0||Math.hypot(...direction)<E)throw Error("invalid insertion command");
 return {kind:"insert",ko,en,actions:[{select,translate:unit(direction).map(x=>x*depth)}]}
}
const span=(vertices,i)=>[Math.min(...vertices.map(v=>v[i])),Math.max(...vertices.map(v=>v[i]))];
const match=(tags,selector)=>Object.entries(selector).every(([k,v])=>tags[k]===v);
// Frame is orthonormal; depth increases inward from the open mouth.
export function auditInsertion(compiled,step,{origin,widthAxis,heightAxis,depthAxis,left,right,insert,unitsMm=50,minDepth=.2,samples=128}){
 if(![origin,widthAxis,heightAxis,depthAxis].every(finite3)||![left,right,insert].every(v=>v&&Object.keys(v).length)||!Number.isFinite(unitsMm)||unitsMm<=0||!Number.isFinite(minDepth)||minDepth<=0||!Number.isInteger(samples)||samples<8||samples>1024)throw Error("invalid insertion frame");
 const axes=[widthAxis,heightAxis,depthAxis].map(unit);if(Math.abs(dot(axes[0],axes[1]))>E||Math.abs(dot(axes[0],axes[2]))>E||Math.abs(dot(axes[1],axes[2]))>E)throw Error("non-orthogonal insertion frame");
 const local=p=>axes.map(a=>dot(sub(p,origin),a)),thickness=f=>{const v=f.material.thicknessMm;if(!Number.isFinite(v)||v<=0)throw Error("missing thickness");return v/unitsMm};
 let minClearance=Infinity,maxDepth=0,initialDepth=0,prevDepth=0,violations=[],engaged=0;
 for(let i=0;i<=samples;i++){
  const f=compiled.sample(step,i/samples),walls=[left,right].map(s=>f.filter(q=>match(q.tags,s))),cards=f.filter(q=>match(q.tags,insert));
  if(walls.some(w=>w.length!==1)||cards.length!==1)throw Error("insertion audit requires two single walls and one insert face");
  const [a,b]=walls.map(w=>w[0]),c=cards[0];if(a.sheet!==b.sheet||c.sheet===a.sheet)throw Error("invalid sheet membership");
  const A=a.v.map(local),B=b.v.map(local),C=c.v.map(local),nA=axes.map(x=>dot(a.normal,x)),nB=axes.map(x=>dot(b.normal,x)),nC=axes.map(x=>dot(c.normal,x));
  if(Math.abs(nA[0])<E||Math.abs(nB[0])<E||Math.abs(nA[2])>E||Math.abs(nB[2])>E||Math.abs(nC[0])<1-E)throw Error("unsupported channel or insert orientation");
  const hA=span(A,1),hB=span(B,1),dA=span(A,2),dB=span(B,2),h=span(C,1),d=span(C,2),mouth=Math.max(dA[0],dB[0]),back=Math.min(dA[1],dB[1]),depth=Math.max(0,Math.min(back,d[1])-Math.max(mouth,d[0]));
  if(i===0)initialDepth=depth;maxDepth=Math.max(maxDepth,depth);if(depth+E<prevDepth)violations.push({phase:i/samples,kind:"retraction"});prevDepth=depth;
  if(d[1]>back+E)violations.push({phase:i/samples,kind:"beyond-channel"});
  if(depth<=E)continue;engaged++;
  if(h[0]<Math.max(hA[0],hB[0])-E||h[1]>Math.min(hA[1],hB[1])+E)violations.push({phase:i/samples,kind:"height-outside"});
  for(const v of C){const wallX=(P,n)=>P[0][0]-(n[1]*(v[1]-P[0][1])+n[2]*(v[2]-P[0][2]))/n[0];const low=wallX(A,nA),high=wallX(B,nB),clearance=Math.min(v[0]-low-thickness(a)/(2*Math.abs(nA[0])),high-v[0]-thickness(b)/(2*Math.abs(nB[0])))-thickness(c)/2;minClearance=Math.min(minClearance,clearance);if(clearance< -E)violations.push({phase:i/samples,kind:"insufficient-clearance"})}
 }
 if(initialDepth>E)violations.push({kind:"already-inserted"});
 if(prevDepth<minDepth-E)violations.push({kind:"insufficient-depth"});
 return {samples:samples+1,engaged,initialDepth,finalDepth:prevDepth,maxDepth,minClearanceMm:Number.isFinite(minClearance)?minClearance*unitsMm:null,violations:violations.slice(0,16),violationCount:violations.length,passed:!violations.length&&engaged>0,limitations:["Open prismatic channel with two planar walls and one planar insert.","No friction, retention or physical lock; thickness is nominal."]}
}
