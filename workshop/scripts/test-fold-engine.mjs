import assert from "node:assert/strict";
import {classifyFaces,auditContacts} from "../src/engine/contact-audit.js";
import {sub,cross,unit} from "../src/engine/rigid-fold.js";
import {compileRecipe,auditRecipe} from "../src/engine/rigid-fold.js";
import {createRecipeModel} from "../src/engine/recipe-model.js";
import {dartRecipe,dartPresentation,dartVisual,creaseRecipe,flatRecipes} from "../src/content/fold-recipes.js";
for(const recipe of [dartRecipe,creaseRecipe,...flatRecipes]){const audit=auditRecipe(compileRecipe(recipe));assert.ok(audit.passed,JSON.stringify(audit));const contact=auditContacts(compileRecipe(recipe));assert.ok(contact.passed,JSON.stringify(contact));console.log(recipe.id,"contact audit",contact.frames,contact.pairs);const m=recipe===dartRecipe?createRecipeModel(recipe,dartPresentation,dartVisual):createRecipeModel(recipe);for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++){const svg=m.scene(k,j/16,m.stepCameras[k]);assert.ok(svg.startsWith("<svg"));assert.ok(!/NaN|Infinity|undefined/.test(svg))}console.log(recipe.id,audit)}
const wrong=structuredClone(creaseRecipe);wrong.steps[0].actions[0].axis=[[0,1,0],[1,1,0]];assert.throws(()=>compileRecipe(wrong));

const collisionFixture={id:"deliberate-crossing",sheets:[{material:{front:"#fff",back:"#aaa"},regions:[{tags:{part:"fixed"},vertices:[[-2,0,-1],[-2,0,1],[2,0,1],[2,0,-1]]}]},{material:{front:"#fff",back:"#aaa"},regions:[{tags:{part:"moving"},vertices:[[.2,1,-.5],[.2,1,.5],[1.2,1,.5],[1.2,1,-.5]]}]}],steps:[{kind:"test",actions:[{select:{part:"moving"},axis:[[0,0,0],[0,0,1]],degrees:-90}]}]};
assert.ok(!auditContacts(compileRecipe(collisionFixture)).passed,"Must reject deliberate penetration");
const face=v=>({v,normal:unit(cross(sub(v[1],v[0]),sub(v[2],v[0])))});
const horizontal=face([[-1,0,-1],[-1,0,1],[1,0,1],[1,0,-1]]);
for(const [v,expected] of [[[[0,-1,-.5],[0,1,-.5],[0,1,.5],[0,-1,.5]],"interior-crossing"],[[[0,0,-.5],[0,1,-.5],[0,1,.5],[0,0,.5]],"boundary-contact"],[[[-.5,0,-.5],[-.5,0,.5],[.5,0,.5],[.5,0,-.5]],"coplanar-overlap"],[[[0,2,-.5],[0,3,-.5],[0,3,.5],[0,2,.5]],"separate"],[[[1,0,-1],[1,0,1],[2,0,1],[2,0,-1]],"boundary-contact"]]){const b=face(v);assert.equal(classifyFaces(horizontal,b),expected);assert.equal(classifyFaces(b,horizontal),expected)}
