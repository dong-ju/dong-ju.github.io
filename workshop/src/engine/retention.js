// Directional geometric retention: test straight extraction of a whole sheet
// against a specified folded gate. Does not model friction, force or all escape paths.
import {unit,sub,dot} from "./rigid-fold.js";
import {classifyFaces} from "./contact-audit.js";
const finite3=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
const match=(f,q)=>Object.entries(q).every(([k,v])=>f.tags[k]===v);
export function gateCommand({select,axis,degrees,open=false}){
 if(!select||!Object.keys(select).length||!Array.isArray(axis)||axis.length!==2||!axis.every(finite3)||Math.hypot(...sub(axis[0],axis[1]))<1e-9||!Number.isFinite(degrees)||Math.abs(degrees)<1e-9||Math.abs(degrees)>180)throw Error("invalid gate command");
 return {kind:open?"unlock-gate":"lock-gate",ko:open?"막는 날개를 다시 열기":"입구의 날개를 접어 막기",en:open?"Open the retaining flap":"Fold the retaining flap",actions:[{select,axis,degrees,rotateStackNormal:true}]}
}
export function auditRetention(compiled,step,{insert,gate,direction,distance,samples=256,expectedBlocked=true}){
 if(!insert||!Object.keys(insert).length||!gate||!Object.keys(gate).length||!finite3(direction)||Math.hypot(...direction)<1e-9||!Number.isFinite(distance)||distance<=0||!Number.isInteger(samples)||samples<16||samples>4096)throw Error("invalid retention probe");
 const end=compiled.sample(step,1),moving=end.filter(f=>match(f,insert)),gates=end.filter(f=>match(f,gate));
 if(!moving.length||!gates.length||new Set(moving.map(f=>f.sheet)).size!==1||moving.length!==end.filter(f=>f.sheet===moving[0].sheet).length||gates.some(g=>g.sheet===moving[0].sheet))throw Error("retention requires a complete independent insert and separate gate");
 const fixed=end.filter(f=>f.sheet!==moving[0].sheet),dir=unit(direction);
 let blockedSamples=0,firstBlocked=null,gateCrossings=0,otherCrossings=0,initialCrossings=0;
 for(let i=0;i<=samples;i++){let blocked=false;for(const f of moving){const moved={...f,v:f.v.map(p=>p.map((v,j)=>v+dir[j]*distance*i/samples))};for(const g of fixed){if(classifyFaces(moved,g)!=="interior-crossing")continue;if(i===0)initialCrossings++;if(gates.includes(g)){gateCrossings++;blocked=true}else otherCrossings++}}if(blocked){blockedSamples++;if(firstBlocked===null)firstBlocked=distance*i/samples}}
 const isBlocked=blockedSamples>0;
 return {samples:samples+1,expectedBlocked,isBlocked,blockedSamples,firstBlocked,gateCrossings,otherCrossings,initialCrossings,passed:!initialCrossings&&!otherCrossings&&isBlocked===expectedBlocked,limitations:["Only the prescribed straight extraction direction is tested.","Sampled zero-thickness surfaces; no force, friction, elasticity or global escape proof."]}
}
