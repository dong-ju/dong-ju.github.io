import assert from "node:assert/strict";
import {compileRecipe,auditRecipe} from "../src/engine/rigid-fold.js";
import {createRecipeModel} from "../src/engine/recipe-model.js";
import {dartRecipe,dartPresentation,dartVisual,creaseRecipe,flatRecipes} from "../src/content/fold-recipes.js";
for(const recipe of [dartRecipe,creaseRecipe,...flatRecipes]){const audit=auditRecipe(compileRecipe(recipe));assert.ok(audit.passed,JSON.stringify(audit));const m=recipe===dartRecipe?createRecipeModel(recipe,dartPresentation,dartVisual):createRecipeModel(recipe);for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++){const svg=m.scene(k,j/16,m.stepCameras[k]);assert.ok(svg.startsWith("<svg"));assert.ok(!/NaN|Infinity|undefined/.test(svg))}console.log(recipe.id,audit)}
const wrong=structuredClone(creaseRecipe);wrong.steps[0].actions[0].axis=[[0,1,0],[1,1,0]];assert.throws(()=>compileRecipe(wrong));
