// Ideal rigid hull check. No water absorption, force, wet stiffness or flotation certification.
const E=1e-7,pointKey=p=>p.map(x=>Math.round(x*1e8)).join(","),distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
export function auditHull(compiled,{step=compiled.records.length-1,paperGsm=80}={}){
 const r=compiled.recipe,m=r.steps[step].actions[0]?.mechanism;if(m?.kind!=="gusset-hull"||!Number.isFinite(r.unitsMm)||r.unitsMm<=0||!Number.isFinite(paperGsm)||paperGsm<=0)throw Error("Invalid hull audit inputs");
 const {bx,bz,h}=m,faces=compiled.sample(step,1),edges=new Map(),problems=[];
 for(const f of faces)for(let i=0;i<f.vertices.length;i++){const a=f.vertices[i],b=f.vertices[(i+1)%f.vertices.length],ka=pointKey(a.uv),kb=pointKey(b.uv),key=[ka,kb].sort().join("|"),edge=ka<kb?[a.p,b.p]:[b.p,a.p];if(!edges.has(key))edges.set(key,[]);edges.get(key).push(edge)}
 let seamError=0,rim=Infinity,boundaryEdges=0,joinedEdges=0;
 for(const group of edges.values()){if(group.length===1){boundaryEdges++;rim=Math.min(rim,...group[0].map(p=>p[1]))}else if(group.length===2){joinedEdges++;seamError=Math.max(seamError,distance(group[0][0],group[1][0]),distance(group[0][1],group[1][1]))}else problems.push("nonmanifold edge")}
 if(seamError>E)problems.push("open seam");if(Math.abs(rim-h)>E)problems.push("rim below intended height");
 const base=faces.filter(f=>f.tags.panel==="base"),walls=faces.filter(f=>f.tags.panel==="wall-x"||f.tags.panel==="wall-z");
 if(base.length!==1||base[0].v.some(p=>Math.abs(p[1])>E)||walls.length!==4)problems.push("missing base or walls");
 for(const f of walls){const k=f.tags.panel==="wall-x"?0:2,w=k===0?f.tags.sx*bx:f.tags.sz*bz;if(f.v.some(p=>Math.abs(p[k]-w)>E)||Math.abs(Math.max(...f.v.map(p=>p[1]))-h)>E)problems.push("wall not vertical")}
 const u=r.unitsMm,width=2*bx*u,length=2*bz*u,depth=h*u,area=width*length,paperMassG=compiled.initialArea*u*u/1e6*paperGsm;
 return {passed:!problems.length,problems,boundaryEdges,joinedEdges,seamError,rimMm:rim*u,baseMm:[width,length],depthMm:depth,paperMassG,idealDisplacementAtRimMl:area*depth/1000,idealEmptyDraftMm:paperMassG*1000/area,limitations:["Ideal geometry only; assumes vertical walls stay open, paper does not absorb water, and flat waterline.","No self-lock, wet strength, leakage, stability or real floating test."]}
}
