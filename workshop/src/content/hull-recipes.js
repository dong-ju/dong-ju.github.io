import {hullRegions,hullCommand} from "../engine/hull-mechanism.js";
export function makeHullRecipe({bx=.6,bz=1,h=.35}={}){
 if(![bx,bz,h].every(x=>Number.isFinite(x)&&x>0)||h>=Math.min(bx,bz))throw Error("invalid hull size");
 const regions=hullRegions(bx,bz,h),material={front:"#7396B2",back:"#F5E6CD",widthMm:(bx+h)*100,heightMm:(bz+h)*100,thicknessMm:.1,thicknessAssumed:true};
 const crease=(axis,undo)=>({kind:undo?"unfold":"crease-fold",ko:axis==="x"?(undo?"긴 변의 종이를 다시 펼치기":"긴 변 양쪽에 접기선 만들기"):(undo?"짧은 변의 종이를 다시 펼치기":"짧은 변 양쪽에 접기선 만들기"),en:axis==="x"?(undo?"Unfold the long sides":"Precrease the long sides"):(undo?"Unfold the short sides":"Precrease the short sides"),actions:[-1,1].map(s=>({select:{[axis==="x"?"bandX":"bandZ"]:s},axis:axis==="x"?[[s*bx,0,0],[s*bx,0,1]]:[[0,0,s*bz],[1,0,s*bz]],degrees:(axis==="x"?s:-s)*(undo?-180:180),reverseOrder:true}))});
 return {id:"gusset-paper-boat",unitsMm:50,sheets:[{material,regions}],steps:[crease("x",false),crease("x",true),crease("z",false),crease("z",true),{...hullCommand({bx,bz,h}),ko:"네 벽을 올리면서 모서리 주름을 바깥으로 모으기",en:"Raise the four walls and gather the corner folds"}]}
}
export const hullRecipe=makeHullRecipe();
export const hullProfiles=hullRecipe.steps.map(s=>({kind:s.kind,view:"overhead-oblique",focus:s.kind==="gusset-hull"?"four walls and corner gussets":"moving edges",fixed:"bottom",target:"open hull",cameraRange:{az:[.4,.65,.9,1.15],el:[.45,.65,.85]}}));
export const hullVisual={hiddenCreases:[{normal:[1,0,0],offset:.6,beforeStep:0,atStart:true},{normal:[1,0,0],offset:-.6,beforeStep:0,atStart:true},{normal:[0,0,1],offset:1,beforeStep:2,atStart:true},{normal:[0,0,1],offset:-1,beforeStep:2,atStart:true},...[-1,1].flatMap(sx=>[-1,1].map(sz=>({normal:[-sx*sz,0,1],offset:sz*(1-.6),beforeStep:4,atStart:true})))]};
