// Traditional folding techniques. Internal fixtures only.
const material={front:"#719DA5",back:"#F2E5C9",widthMm:150,heightMm:150,thicknessMm:.1,thicknessAssumed:true};
const sheet={material,regions:[{tags:{},vertices:[[-1,0,0],[0,0,1],[1,0,0],[0,0,-1]]}]};
const square={material,regions:[{tags:{},vertices:[[-1,0,-1],[-1,0,1],[1,0,1],[1,0,-1]]}]};
const action=(normal,offset,axis,degrees,extra={})=>({select:{},plane:{normal,offset},axis,degrees,reverseOrder:true,...extra});
const step=(kind,actions)=>({kind,ko:kind,en:kind,actions});
const axis=[[0,0,-1],[0,0,1]],k=Math.SQRT2-1;
const crease=(degrees)=>[step("crease",[action([1,0,0],0,axis,degrees,{tag:{creaseRight:true},stack:degrees<0?"bottom":"top"})]),step("unfold",[{select:{creaseRight:true},axis,degrees:-degrees,reverseOrder:true}])];
const valley={id:"reference-valley-crease",sheets:[sheet],steps:crease(180)};
const mountain={id:"reference-mountain-crease",sheets:[sheet],steps:crease(-180)};
const kite={id:"reference-kite-base",sheets:[sheet],steps:[...crease(180),...[-1,1].map(q=>step("align-edge",[action([q,0,k],k,[[0,0,1],[q*k,0,0]],-q*180,{tag:{kiteSide:q}})]))]};
const blintz={id:"reference-blintz-base",sheets:[sheet],steps:[[-1,0],[1,0],[0,-1],[0,1]].map(([x,z])=>step("corner-to-center",[action([x,0,z],.5,[[.5*x+z,0,.5*z-x],[.5*x-z,0,.5*z+x]],180,{tag:{corner:x+","+z}})]))};
const cupboard={id:"reference-cupboard-base",sheets:[square],steps:[...crease(180),...[-1,1].map(q=>step("edge-to-center",[action([q,0,0],.5,[[q*.5,0,-1],[q*.5,0,1]],q*180,{tag:{door:q}})]))]};
const referenceFolds=[valley,mountain,kite,blintz,cupboard];
const near=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))<1e-7;
function verifyReferenceFold(r,c,check){
const last=c.sample(r.steps.length-1,1),points=last.flatMap(f=>f.v);
if(r===valley||r===mountain){check(c.sample(0,.5).filter(f=>f.tags.creaseRight).flatMap(f=>f.v).some(v=>(r===valley?v[1]:-v[1])>.9),"direction");check(last.every(f=>f.vertices.every(v=>near(v.p,v.uv))),"unfold restores material");}
else if(r===kite){for(const q of [-1,1])check(last.filter(f=>f.tags.kiteSide===q).flatMap(f=>f.v).some(v=>near(v,[0,0,-k])),"side tip reaches center");check(Math.abs(Math.max(...points.map(v=>v[0]))-(1-k))<1e-7,"width");check(Math.abs(Math.min(...points.map(v=>v[0]))+(1-k))<1e-7,"symmetry");}
else if(r===blintz){for(const key of ["-1,0","1,0","0,-1","0,1"])check(last.filter(f=>f.tags.corner===key).flatMap(f=>f.v).some(v=>near(v,[0,0,0])),"corner reaches center");check(points.every(v=>Math.abs(v[0])<=.5000001&&Math.abs(v[2])<=.5000001),"square footprint");}
else if(r===cupboard){for(const q of [-1,1])for(const z of [-1,1])check(last.filter(f=>f.tags.door===q).flatMap(f=>f.v).some(v=>near(v,[0,0,z])),"edge reaches center");check(points.every(v=>Math.abs(v[0])<=.5000001),"width");}}
export {referenceFolds,verifyReferenceFold};
