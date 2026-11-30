// Exact symmetric corner-gusset mechanism for a rectangular open hull.
const E=1e-8;
export function validateHullMechanism(m){
 if(m?.kind!=="gusset-hull"||!["wall-x","wall-z","corner-x","corner-z"].includes(m.panel)||![-1,1].includes(m.sx)||![-1,1].includes(m.sz)||![m.bx,m.bz,m.h].every(v=>Number.isFinite(v)&&v>0)||![m.from,m.to].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||m.from===m.to)throw Error("invalid hull mechanism");
 return m
}
export function hullPoint(uv,m,t){
 const {panel,sx,sz,bx,bz,h}=m,b=(m.from+(m.to-m.from)*t)*Math.PI/2,c=Math.cos(b),s=Math.sin(b),x=(sx*uv[0]-bx)/h,z=(sz*uv[2]-bz)/h;
 if(panel==="wall-x")return [sx*(bx+h*x*c),h*x*s,uv[2]];
 if(panel==="wall-z")return [uv[0],h*z*s,sz*(bz+h*z*c)];
 const u=(c+Math.SQRT2*s*s)/(1+s*s),v=s*(2-Math.SQRT2*c)/(1+s*s),a=panel==="corner-x"?x-z:z-x,d=panel==="corner-x"?z:x;
 if(a< -E||d< -E||a+d>1+E)throw Error("invalid corner sector");
 return [sx*(bx+h*(d*u+(panel==="corner-x"?a*c:0))),h*(a*s+d*v),sz*(bz+h*(d*u+(panel==="corner-z"?a*c:0)))]
}
export function hullRegions(bx,bz,h){
 const rect=(x0,z0,x1,z1)=>[[x0,0,z0],[x0,0,z1],[x1,0,z1],[x1,0,z0]];
 const regions=[{tags:{panel:"base"},vertices:rect(-bx,-bz,bx,bz)}];
 for(const sx of [-1,1])regions.push({tags:{panel:"wall-x",sx,sz:1,bandX:sx},vertices:rect(Math.min(sx*bx,sx*(bx+h)),-bz,Math.max(sx*bx,sx*(bx+h)),bz)});
 for(const sz of [-1,1])regions.push({tags:{panel:"wall-z",sx:1,sz,bandZ:sz},vertices:rect(-bx,Math.min(sz*bz,sz*(bz+h)),bx,Math.max(sz*bz,sz*(bz+h)))});
 for(const sx of [-1,1])for(const sz of [-1,1]){
  const O=[sx*bx,0,sz*bz],A=[sx*(bx+h),0,sz*bz],B=[sx*bx,0,sz*(bz+h)],D=[sx*(bx+h),0,sz*(bz+h)];
  for(const [panel,vs] of [["corner-x",[O,D,A]],["corner-z",[O,B,D]]])regions.push({tags:{panel,sx,sz,bandX:sx,bandZ:sz},vertices:sx*sz===1?vs:[...vs].reverse()})
 }
 return regions
}
export function hullCommand({bx,bz,h,from=0,to=1}){
 return {kind:"gusset-hull",actions:hullRegions(bx,bz,h).filter(r=>r.tags.panel!=="base").map(r=>({select:r.tags,mechanism:validateHullMechanism({kind:"gusset-hull",...r.tags,bx,bz,h,from,to})}))}
}
