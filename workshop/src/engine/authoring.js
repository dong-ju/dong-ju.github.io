// Editor draft -> ordinary engine recipe. No evaluation of imported code.
// Coordinates are millimetres in the fixed XZ work plane, +Y is toward the viewer.
// This first editor intentionally permits flat folds and one terminal angled fold.
import {compileRecipe,auditRecipe,sub,dot} from "./rigid-fold.js";
import {auditContacts} from "./contact-audit.js";
import {auditLayers} from "./layer-audit.js";
const E=1e-8,S=100,MAX_STEPS=16,MAX_FACES=48;
export const newDraft=()=>({schema:1,id:"local-paper",ko:"나의 종이접기",en:"My paper fold",width:150,height:150,front:"#659985",back:"#F5E6CD",thickness:.1,steps:[{ko:"오른쪽을 왼쪽으로 접기",en:"Fold right to left",a:[0,-75],b:[0,75],side:-1,angle:180}]});
export const newFold=()=>({ko:"종이 접기",en:"Fold paper",a:[0,-50],b:[0,50],side:-1,angle:180});
const numeric=(v,name,min,max)=>{if((typeof v!=="number"&&typeof v!=="string")||String(v).trim()===""||!Number.isFinite(Number(v))||Number(v)<min||Number(v)>max)throw Error("Invalid "+name+" ("+min+"–"+max+")");return Number(v)};
const label=(v,name,max=100)=>{if(typeof v!=="string"||!v.trim()||v.length>max)throw Error("Invalid "+name);return v.trim()};
const color=v=>{if(typeof v!=="string"||!/^#[0-9a-f]{6}$/i.test(v))throw Error("Invalid paper color");return v};
export function normalizeDraft(d){
 if(!d||d.schema!==1||!Array.isArray(d.steps)||!d.steps.length||d.steps.length>MAX_STEPS)throw Error("Expected schema 1 and 1–16 steps");
 const width=numeric(d.width,"width",20,1000),height=numeric(d.height,"height",20,1000),thickness=numeric(d.thickness,"thickness",.01,2);
 const id=label(d.id,"ID",60);if(!/^[a-z0-9-]+$/.test(id))throw Error("ID must be lowercase letters, digits or hyphens");
 const point=(p,k)=>{if(!Array.isArray(p)||p.length!==2)throw Error("Invalid crease point "+k);return p.map((v,i)=>numeric(v,"crease coordinate",-2000,2000))};
 return {schema:1,id,ko:label(d.ko,"Korean title"),en:label(d.en,"English title"),width,height,thickness,front:color(d.front),back:color(d.back),steps:d.steps.map((s,k)=>{
 if(!s||typeof s!=="object")throw Error("Invalid step "+(k+1));const a=point(s.a,"A"),b=point(s.b,"B"),side=numeric(s.side,"side",-1,1),angle=numeric(s.angle,"angle",-180,180);
 if(Math.hypot(a[0]-b[0],a[1]-b[1])<.01||![-1,1].includes(side)||Math.abs(angle)<.01)throw Error("Invalid crease/direction at step "+(k+1));
 if(k<d.steps.length-1&&Math.abs(Math.abs(angle)-180)>E)throw Error("Only the final step may be non-flat");
 return {ko:label(s.ko,"step Korean label"),en:label(s.en,"step English label"),a,b,side,angle}
 })};
}
export function importDraft(text){if(typeof text!=="string"||text.length>64000)throw Error("Draft JSON too large");return normalizeDraft(JSON.parse(text))}
export function buildDraft(d){
 const draft=normalizeDraft(d),w=draft.width/S/2,h=draft.height/S/2,base={id:draft.id,sheets:[{material:{front:draft.front,back:draft.back,widthMm:draft.width,heightMm:draft.height,thicknessMm:draft.thickness,thicknessAssumed:true},regions:[{tags:{},vertices:[[-w,0,-h],[-w,0,h],[w,0,h],[w,0,-h]]}]}],steps:[]};
 let compiled;
 for(let k=0;k<draft.steps.length;k++){
 const s=draft.steps[k],a=[s.a[0]/S,0,s.a[1]/S],b=[s.b[0]/S,0,s.b[1]/S],v=sub(b,a),normal=[-s.side*v[2],0,s.side*v[0]],angle=-s.side*s.angle;
 const before=compiled?compiled.sample(k-1,1):base.sheets[0].regions.map(r=>({v:r.vertices}));
 const distances=before.flatMap(f=>f.v.map(p=>dot(normal,sub(p,a))));
 if(!distances.some(x=>x>E)||!distances.some(x=>x< -E))throw Error("Crease must divide the current paper at step "+(k+1));
 base.steps.push({kind:"crease-fold",ko:s.ko,en:s.en,actions:[{select:{},axis:[a,b],degrees:angle,plane:{normal,offset:dot(normal,a)},stack:s.angle>0?"top":"bottom",reverseOrder:true}]});
 compiled=compileRecipe({...base,steps:[...base.steps]});
 if(compiled.records.at(-1).after.length>MAX_FACES)throw Error("Too many paper faces at step "+(k+1));
 }
 const recipe={...base,steps:[...base.steps]},geometry=auditRecipe(compiled),contact=auditContacts(compiled,{samplesPerHalfTurn:36}),layers=auditLayers(compiled);
 const report={passed:geometry.passed&&contact.passed&&layers.passed,geometry,contact,layers,limits:"Sampled rigid sheet checks; physical usability is not certified."};
 return {draft,recipe,report};
}
