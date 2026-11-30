import * as basic from "../fold-basic.js";
import * as wave from "../wave.js";
import * as dart from "../parallel-dart.js";
import * as plane from "./plane-engine.js";
import * as moon from "./moon-engine.js";
const basicModel=d=>({steps:d.ops.length,camera:d.view,scene:(i,u,o)=>basic.scene(d,i,u,o),labels:d.ops.map(x=>[x.ko,x.en])});
export const models={
...Object.fromEntries(basic.designs.map(d=>[d.id,basicModel(d)])),
"wave-screen":{steps:wave.design.steps,camera:{az:.58,el:.42},scene:wave.scene,labels:wave.stepNames.map((s,i)=>[s,i===7?"Open the pleats":"Pleat "+(i+1)])},
"parallel-dart":{steps:dart.design.steps,camera:{az:.48,el:1.02},stepCameras:[{"az":0,"el":1.22},{"az":0,"el":1.22},{"az":0,"el":1.22},{"az":0,"el":1.22},{"az":0,"el":1.22},{"az":0,"el":1.22},{"az":1.03,"el":0.7},{"az":0.92,"el":0.84},{"az":0.48,"el":1.02}],scene:dart.scene,labels:dart.labels},
"plane":{steps:plane.steps,camera:{az:.68,el:.94},scene:plane.scene,labels:plane.labels},
"moonlit-forest":{steps:moon.stages.length,camera:{az:.2,el:.12},scene:moon.scene,labels:moon.stages.map(s=>[s.ko,s.en])}
};
export const thumbnail=id=>{const m=models[id];return m?m.scene(m.steps-1,1,m.camera):null};
