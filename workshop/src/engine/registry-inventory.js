import {hullRecipe} from "../content/hull-recipes.js";
import {recipes} from "../../catalog.js";
import {foldResearch,foldCategories} from "../../origami-categories.js";
import {dartRecipe,flatRecipes} from "../content/fold-recipes.js";
import {linkedPleatRecipe} from "../content/linked-pleat.js";
import {reverseRecipes} from "../content/reverse-recipes.js";
import {pocketRecipe} from "../content/pocket-recipes.js";
import {assemblyRecipe} from "../content/assembly-recipes.js";
import {retentionRecipe} from "../content/retention-recipes.js";
import {registeredCandidates} from "../content/registered-candidates.js";
import {geometrySignature} from "./registration.js";
import {candidateSignature} from "./batch-authoring.js";
let cache;
export function registryInventory(){
 if(cache)return cache;
 const defs=[dartRecipe,...flatRecipes,linkedPleatRecipe,...reverseRecipes,pocketRecipe,assemblyRecipe,retentionRecipe,hullRecipe],fam=["","","","pleat","inside","outside","pocket","insert","retention"];
 const geometry=[...defs.map((r,i)=>({id:r.id,signature:geometrySignature(r),family:fam[i]?"template:"+fam[i]:null})),...registeredCandidates.map(e=>({id:e.draft.id,signature:geometrySignature(e.recipe),family:candidateSignature(e.draft)}))];
 const ids=[...new Set([...recipes,...foldResearch].map(r=>r.id))];
 return cache={ids,groups:foldCategories.map(r=>r.id),geometry,coverage:{reservedIds:ids.length,commonEngineModels:geometry.length,legacyAndResearch:"ID comparison only"}}
}
