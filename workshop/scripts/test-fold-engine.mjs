import assert from "node:assert/strict";
import {auditLayers,thicknessEstimate,orderLayerFaces} from "../src/engine/layer-audit.js";
import {dot} from "../src/engine/rigid-fold.js";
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

for(const recipe of [dartRecipe,creaseRecipe,...flatRecipes]){const c=compileRecipe(recipe),r=auditLayers(c);assert.ok(r.passed,JSON.stringify(r));const estimate=thicknessEstimate(c,r);assert.equal(estimate.assumed,true);for(let k=0;k<r.snapshots.length;k++){const s=r.snapshots[k],f=c.sample(k,1);for(const eye of [[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[.5,.5,.5]]){const sorted=orderLayerFaces(f,s,eye,(a,b)=>a.layer-b.layer);for(const e of s.edges){const [a,b]=dot(e.normal,eye)>=0?[e.from,e.to]:[e.to,e.from];assert.ok(sorted.indexOf(f[a])<sorted.indexOf(f[b]))}}}}
const wrongStack=structuredClone(creaseRecipe);wrongStack.steps[0].actions[0].stack="bottom";assert.ok(!auditLayers(compileRecipe(wrongStack)).passed);

// Compound joints: child axes follow parent motion; independent world-space hinges would tear the sheet.
import {linkedPleatRecipe,linkedProfiles} from "../src/content/linked-pleat.js";
const linked=compileRecipe(linkedPleatRecipe);
assert.ok(auditRecipe(linked,Array.from({length:129},(_,i)=>i/128)).passed);
assert.ok(auditContacts(linked).passed);
assert.ok(auditLayers(linked).passed);
for(const f of linked.sample(1,1))for(const v of f.vertices)assert.ok(Math.hypot(...sub(v.p,v.uv))<1e-7);
const broken=structuredClone(linkedPleatRecipe);broken.steps[0].actions[1].joints.shift();assert.throws(()=>compileRecipe(broken),/linked hinge constraint failed/);
const linkedModel=createRecipeModel(linkedPleatRecipe,linkedProfiles);for(let k=0;k<linkedModel.steps;k++)for(let j=0;j<=16;j++)assert.ok(!/NaN|Infinity|undefined/.test(linkedModel.scene(k,j/16,linkedModel.stepCameras[k])));

import {solveHingeTargets,resolveHingeTargets} from "../src/engine/hinge-solver.js";
import {pleatTarget,pleatSolution} from "../src/content/linked-pleat.js";
const cloneSpec=s=>JSON.parse(JSON.stringify(s));
const multiSpec=cloneSpec(pleatTarget);
multiSpec.targets.push({point:[1,0,0],target:[.5,Math.sqrt(3)/2,0],joints:[multiSpec.targets[0].joints[0]]});
const multi=resolveHingeTargets(multiSpec);
const mirror=cloneSpec(pleatTarget);mirror.variables=mirror.variables.map(v=>({min:-v.max,max:-v.min,initial:-v.initial}));const mirrored=resolveHingeTargets(mirror);
const impossible=cloneSpec(pleatTarget);impossible.targets[0].target=[4,0,0];const noSolution=solveHingeTargets(impossible);
const conflicting=cloneSpec(multiSpec);conflicting.targets.push({...conflicting.targets[0],target:[1.5,0,0]});const conflict=solveHingeTargets(conflicting);
const invalid=cloneSpec(pleatTarget);invalid.targets[0].joints[0].variable=99;

assert.ok(pleatSolution.converged);assert.ok(Math.abs(pleatSolution.angles[0]-60)<1e-5);assert.ok(Math.abs(pleatSolution.angles[1]+120)<1e-5);
assert.ok(multi.converged);assert.ok(Math.abs(mirrored.angles[0]+60)<1e-5);assert.ok(Math.abs(mirrored.angles[1]-120)<1e-5);assert.ok(!noSolution.converged);assert.ok(!conflict.converged);assert.throws(()=>solveHingeTargets(invalid));assert.throws(()=>resolveHingeTargets(impossible));

import {solveHingeTrajectory,targetAtPhase} from "../src/engine/hinge-solver.js";
import {pleatPath,pleatTrajectory} from "../src/content/linked-pleat.js";
assert.ok(pleatTrajectory.converged);assert.ok(pleatTrajectory.maxProbeError<=1e-4);
for(let i=0;i<=256;i++){const u=i/256,faces=linked.sample(0,u),f=faces.find(f=>f.tags.panel===2),v=f.vertices.find(v=>Math.abs(v.uv[0]-2)<1e-8&&Math.abs(v.uv[2])<1e-8);assert.ok(Math.hypot(...sub(v.p,targetAtPhase(pleatPath.targets[0],u)))<=1e-4);const rev=linked.sample(1,1-u);for(const a of faces){const b=rev.find(f=>f.tags.panel===a.tags.panel);for(let j=0;j<a.v.length;j++)assert.ok(Math.hypot(...sub(a.v[j],b.v[j]))<1e-7)}}
const unreachablePath=cloneSpec(pleatPath);unreachablePath.targets[0].target=[4,0,0];assert.ok(!solveHingeTrajectory(unreachablePath,{minSegments:8,maxSegments:16}).converged);
const malformedCurve=cloneSpec(linkedPleatRecipe);malformedCurve.steps[0].actions[0].joints[0].curve[0][1]=4;assert.throws(()=>compileRecipe(malformedCurve),/invalid joint trajectory/);

import {auditReverseBranch,reverseFoldCommand} from "../src/engine/reverse-fold.js";
import {reverseRecipes,makeReverseRecipe,reverseProfiles,reverseVisual} from "../src/content/reverse-recipes.js";
for(const recipe of [...reverseRecipes,makeReverseRecipe(.5),makeReverseRecipe(-.5)]){const c=compileRecipe(recipe),mode=recipe.steps[2].mode;assert.ok(auditRecipe(c,Array.from({length:257},(_,i)=>i/256)).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);assert.ok(auditReverseBranch(c,2,{mode}).passed);assert.ok(!auditReverseBranch(c,2,{mode:mode==="inside"?"outside":"inside"}).passed);const m=createRecipeModel(recipe,reverseProfiles(recipe),reverseVisual(recipe));for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++)assert.ok(!/NaN|Infinity|undefined/.test(m.scene(k,j/16,m.stepCameras[k])))}
assert.throws(()=>reverseFoldCommand({creaseSlope:0}));

import {auditPocket,pocketCommand} from "../src/engine/pocket-mechanism.js";
import {pocketRecipe,makePocketRecipe,pocketProfiles,pocketVisual} from "../src/content/pocket-recipes.js";
for(const r of [pocketRecipe,makePocketRecipe(.75,.35),makePocketRecipe(1.25,.75)]){const c=compileRecipe(r);assert.ok(auditRecipe(c,Array.from({length:129},(_,i)=>i/128)).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);for(let i=0;i<r.steps.length;i++)assert.ok(auditPocket(c,i,r.steps[i].actions[0].mechanism).passed);const m=createRecipeModel(r,pocketProfiles,pocketVisual);for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++)assert.ok(!/NaN|Infinity|undefined/.test(m.scene(k,j/16,m.stepCameras[k])))}
assert.throws(()=>pocketCommand({from:1,to:1}));
assert.throws(()=>makePocketRecipe(1,0));

import {auditInsertion,insertCommand} from "../src/engine/assembly.js";
import {assemblyRecipe,makeAssemblyRecipe,assemblyFrame,assemblyProfiles,assemblyVisual} from "../src/content/assembly-recipes.js";
for(const r of [assemblyRecipe,makeAssemblyRecipe({angle:65,travel:1.6})]){const c=compileRecipe(r);assert.ok(auditRecipe(c,Array.from({length:129},(_,i)=>i/128)).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);assert.ok(auditInsertion(c,2,assemblyFrame).passed);const m=createRecipeModel(r,assemblyProfiles,assemblyVisual);for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++)assert.ok(!/NaN|Infinity|undefined/.test(m.scene(k,j/16,m.stepCameras[k])))}
assert.ok(!auditInsertion(compileRecipe(makeAssemblyRecipe({lower:0,offset:.1})),2,assemblyFrame).passed);
assert.ok(!auditContacts(compileRecipe(makeAssemblyRecipe({lower:0,offset:.1}))).passed);
assert.ok(!auditInsertion(compileRecipe(makeAssemblyRecipe({travel:3})),2,assemblyFrame).passed);
const detached=cloneSpec(assemblyRecipe);detached.steps[2].actions[0].select={part:"receiver",side:1};assert.throws(()=>compileRecipe(detached),/translation must move whole sheet/);
assert.throws(()=>insertCommand({select:{part:"insert"},direction:[0,0,0],depth:1}));

import {auditRetention,gateCommand} from "../src/engine/retention.js";
import {retentionRecipe,makeRetentionRecipe,retentionProbe,retentionProfiles,retentionVisual} from "../src/content/retention-recipes.js";
for(const r of [retentionRecipe,makeRetentionRecipe({angle:65,flapLength:.6})]){const c=compileRecipe(r);assert.ok(auditRecipe(c,Array.from({length:129},(_,i)=>i/128)).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);for(const [i,k] of [2,3,4].entries())assert.ok(auditRetention(c,k,{...retentionProbe,expectedBlocked:i===1}).passed);const m=createRecipeModel(r,retentionProfiles,retentionVisual);for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++)assert.ok(!/NaN|Infinity|undefined/.test(m.scene(k,j/16,m.stepCameras[k])))}
assert.ok(!auditRetention(compileRecipe(makeRetentionRecipe({flapLength:.01})),3,retentionProbe).passed);
assert.throws(()=>gateCommand({select:{gate:true},axis:[[0,0,0],[0,0,0]],degrees:90}));

import {newDraft,newFold,normalizeDraft,importDraft,buildDraft} from "../src/engine/authoring.js";
const draft=newDraft();assert.deepEqual(importDraft(JSON.stringify(draft)),normalizeDraft(draft));assert.ok(buildDraft(draft).report.passed);
const double=cloneSpec(draft);double.steps.push({ko:"아래쪽 접기",en:"Fold bottom",a:[-75,0],b:[75,0],side:1,angle:180});assert.ok(buildDraft(double).report.passed);
for(const angle of [-180,70]){const x=cloneSpec(draft);x.steps[0].angle=angle;assert.ok(buildDraft(x).report.passed)}
for(const mutate of [x=>x.steps[0].a[0]=x.steps[0].b[0]=1000,x=>x.front="<script>",x=>x.steps[0].b=x.steps[0].a,x=>{x.steps[0].angle=60;x.steps.push(newFold())},x=>x.width=1e5,x=>x.steps[0].side=0]){const x=cloneSpec(draft);mutate(x);assert.throws(()=>buildDraft(x))}

import {templateSpecs,templateDraft,normalizeTemplate,importTemplate,buildTemplate,snapCreasePoint} from "../src/engine/template-authoring.js";
for(const s of templateSpecs){const d=templateDraft(s.id),r=buildTemplate(d);assert.deepEqual(importTemplate(JSON.stringify(d)),normalizeTemplate(d));assert.ok(r.report.passed,s.id);const m=createRecipeModel(r.recipe,r.profiles,r.visual);for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++)assert.ok(!/NaN|Infinity|undefined/.test(m.scene(k,j/16,m.stepCameras[k])))}
const shortGateDraft=templateDraft("retention");shortGateDraft.params.flap=.5;assert.ok(!buildTemplate(shortGateDraft).report.passed);
const invalidTemplate=templateDraft("inside");invalidTemplate.params.slope=0;assert.throws(()=>buildTemplate(invalidTemplate));
const snapFaces=[[[0,0],[100,0],[100,100],[0,100]]];for(const [p,k] of [[[.3,.4],"corner"],[[50,1],"midpoint"],[[25,1],"edge"],[[30,30],"free"]])assert.equal(snapCreasePoint(p,snapFaces,2).kind,k);

import {candidateSignature,exampleBatch,parseBatch,runBatch,exportBatch} from "../src/engine/batch-authoring.js";
const batchItems=exampleBatch(),batchVariant=JSON.parse(JSON.stringify(batchItems[0]));batchVariant.id="color-variant";batchVariant.front="#FFDD11";batchVariant.width*=2;batchVariant.height*=2;batchVariant.steps=batchVariant.steps.map(s=>({...s,a:s.a.map(x=>x*2),b:s.b.map(x=>x*2)}));assert.equal(candidateSignature(batchVariant),candidateSignature(batchItems[0]));
const batchGate=templateDraft("retention");batchGate.id="bad-gate";batchGate.params.flap=.5;
const batchResult=runBatch(parseBatch(JSON.stringify([...batchItems,batchVariant,batchGate,{schema:99},batchItems[0]])));assert.deepEqual(batchResult.summary,{total:11,representatives:7,variants:1,failed:1,errors:2,published:0,physicalVerified:0});assert.equal(exportBatch(batchResult).candidates.length,7);assert.equal(exportBatch(batchResult,{includeVariants:true}).candidates.length,8);assert.throws(()=>runBatch(Array(25).fill(batchItems[0])));

import {createBatchQueue,advanceBatch,batchSnapshot,checkpointBatch,restoreBatch,mergeCandidateIndex} from "../src/engine/batch-authoring.js";
const queueTest=createBatchQueue(exampleBatch());advanceBatch(queueTest);advanceBatch(queueTest);const savedQueue=JSON.parse(JSON.stringify(checkpointBatch(queueTest)));const resumedQueue=restoreBatch(savedQueue);while(advanceBatch(resumedQueue)){}assert.deepEqual(batchSnapshot(resumedQueue),runBatch(exampleBatch()));assert.throws(()=>restoreBatch({...savedQueue,processed:999}));
const candidateIndex=mergeCandidateIndex([],batchSnapshot(resumedQueue)),nextCandidate=cloneSpec(exampleBatch()[0]);nextCandidate.id="new-color";nextCandidate.front="#112233";const crossQueue=createBatchQueue([nextCandidate,exampleBatch()[0]],candidateIndex);while(advanceBatch(crossQueue)){}const crossResult=batchSnapshot(crossQueue);assert.equal(crossResult.rows[0].status,"variant");assert.deepEqual(crossResult.rows[1].diagnostics,["duplicate-id"]);assert.ok(runBatch([batchGate]).rows[0].diagnostics.includes("retention"));

import {proposeRepair,proposeBatchRepairs,applyRepairProposals} from "../src/engine/repair-authoring.js";
const repairNear=newDraft();repairNear.id="near-crease";repairNear.steps[0].a[0]=repairNear.steps[0].b[0]=75.5;const repairFar=cloneSpec(repairNear);repairFar.id="far-crease";repairFar.steps[0].a[0]=repairFar.steps[0].b[0]=100;
const repairGate=templateDraft("retention");repairGate.id="short-gate";repairGate.params.flap=.5;const repairItems=[repairNear,repairFar,repairGate,{schema:99},repairNear],repairOriginal=JSON.stringify(repairItems),repairProposals=proposeBatchRepairs(repairItems,runBatch(repairItems));assert.equal(repairProposals.filter(p=>p.status==="proposed").length,2);assert.equal(repairProposals.filter(p=>p.status==="manual").length,2);const repairedBatch=applyRepairProposals(repairItems,repairProposals,[0,2]),repairedResult=runBatch(repairedBatch.items);assert.equal(repairedResult.rows[0].status,"passed");assert.equal(repairedResult.rows[2].status,"passed");assert.equal(JSON.stringify(repairItems),repairOriginal);assert.equal(repairedBatch.history.length,2);const staleRepair=cloneSpec(repairItems);staleRepair[0].front="#AABBCC";assert.throws(()=>applyRepairProposals(staleRepair,repairProposals,[0]));assert.equal(proposeRepair(newDraft()).status,"unchanged");

import {emptyArchive,appendRevision,reviewRevision,archiveIndex,archiveDuplicates,importArchive,saveBatchToArchive} from "../src/engine/candidate-archive.js";
const archiveDraft=newDraft();let localArchive=appendRevision(emptyArchive(),archiveDraft,{expectedVersion:0});localArchive=reviewRevision(localArchive,archiveDraft.id,1,"geometry-reviewed","Checked");localArchive=appendRevision(localArchive,{...archiveDraft,front:"#223344"},{expectedVersion:1});assert.equal(localArchive.works[0].revisions[0].review.status,"geometry-reviewed");assert.equal(localArchive.works[0].revisions[1].review.status,"pending");assert.ok(importArchive(JSON.stringify(localArchive)).works[0].revisions.every(r=>r.review.status==="pending"));assert.throws(()=>appendRevision(localArchive,archiveDraft,{expectedVersion:0}));assert.throws(()=>reviewRevision(localArchive,archiveDraft.id,1,"geometry-reviewed","Checked"));assert.deepEqual(archiveDuplicates(localArchive,{...archiveDraft,id:"other-id"}),[archiveDraft.id]);const storedRepair=saveBatchToArchive(emptyArchive(),repairedBatch.items,repairedResult,repairedBatch.history);assert.equal(storedRepair.saved,2);assert.ok(storedRepair.archive.works.every(w=>w.revisions.length===2&&!w.revisions[0].audit.passed&&w.revisions[1].audit.passed));

import {geometrySignature,compareRegistry,makeRegistration,rebuildRegistration,registrationCatalog} from "../src/engine/registration.js";
import {registryInventory} from "../src/engine/registry-inventory.js";
const registrationInventory=registryInventory(),registrationDraft=newDraft();registrationDraft.id="registry-test-fixture";let regArchive=appendRevision(emptyArchive(),registrationDraft,{expectedVersion:0});const regMeta={goalKo:"검증용",goalEn:"Test",materialsKo:"종이 한 장",materialsEn:"One sheet",group:"geometry",level:1};assert.throws(()=>makeRegistration(regArchive,registrationDraft.id,1,registrationInventory,regMeta));regArchive=reviewRevision(regArchive,registrationDraft.id,1,"geometry-reviewed","Checked");const regPacket=makeRegistration(regArchive,registrationDraft.id,1,registrationInventory,regMeta),regEntry=rebuildRegistration(regPacket,registrationInventory);assert.ok(registrationCatalog(regEntry).engineOnly);assert.equal(registrationCatalog(regEntry).physical,"not-tested");assert.ok(compareRegistry(templateDraft("inside"),registrationInventory).matches.includes("inside-reverse-test"));assert.throws(()=>rebuildRegistration(regPacket,{...registrationInventory,ids:[...registrationInventory.ids,registrationDraft.id]}));

import {makeHullRecipe,hullRecipe,hullProfiles,hullVisual} from "../src/content/hull-recipes.js";
import {auditHull} from "../src/engine/hull-audit.js";
for(const r of [hullRecipe,makeHullRecipe({bx:.8,bz:.8,h:.4})]){const c=compileRecipe(r);assert.ok(auditRecipe(c,Array.from({length:129},(_,i)=>i/128)).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);assert.ok(auditHull(c).passed);assert.ok(!auditHull({...c,sample:(k,u)=>c.sample(k,u*.5)}).passed)}
const hullModel=createRecipeModel(hullRecipe,hullProfiles,hullVisual);for(let k=0;k<hullModel.steps;k++)for(let j=0;j<=16;j++)assert.ok(!/NaN|Infinity|undefined/.test(hullModel.scene(k,j/16,hullModel.stepCameras[k])));

// Research only: shared source prefix, actual compiler and sampled contacts.
const {dragonStudies}=await import("../src/content/dragon-study.js");
assert.deepEqual(dragonStudies[1].steps.slice(0,dragonStudies[0].steps.length),dragonStudies[0].steps);
for(const r of dragonStudies){const c=compileRecipe(r);assert.ok(auditRecipe(c).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);const m=createRecipeModel(r);for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++){const svg=m.scene(k,j/16,m.stepCameras[k]);assert.ok(svg.startsWith("<svg")&&!/NaN|Infinity|undefined/.test(svg));}}

// Reference folding: assert target coordinates, not just valid SVG.
const {referenceFolds,verifyReferenceFold}=await import("../src/content/reference-folds.js");
for(const r of referenceFolds){const c=compileRecipe(r);assert.ok(auditRecipe(c).passed,r.id);assert.ok(auditContacts(c).passed,r.id);assert.ok(auditLayers(c).passed,r.id);verifyReferenceFold(r,c,(ok,msg)=>assert.ok(ok,r.id+" "+msg));const m=createRecipeModel(r);for(let k=0;k<m.steps;k++)for(let j=0;j<=16;j++){const s=m.scene(k,j/16,m.stepCameras[k]);assert.ok(s.startsWith("<svg")&&!/NaN|Infinity|undefined/.test(s));}}

const {complexReferenceFolds,verifyComplexReference}=await import("../src/content/reference-folds.js");
for(const r of complexReferenceFolds){const c=compileRecipe(r);assert.ok(auditRecipe(c).passed,r.id);assert.ok(auditContacts(c).passed,r.id);assert.ok(auditLayers(c).passed,r.id);verifyComplexReference(r,c,(ok,msg)=>assert.ok(ok,r.id+" "+msg));}

const {reverseReferenceFolds,verifyReverseReference}=await import("../src/content/reference-folds.js");
for(const r of reverseReferenceFolds){const c=compileRecipe(r);assert.ok(auditRecipe(c).passed,r.id);assert.ok(auditContacts(c).passed,r.id);assert.ok(auditLayers(c).passed,r.id);verifyReverseReference(r,c,(ok,msg)=>assert.ok(ok,r.id+" "+msg));}

const {squareBase,verifySquareBase}=await import("../src/content/reference-folds.js");
{const c=compileRecipe(squareBase);assert.ok(auditRecipe(c,Array.from({length:129},(_,i)=>i/128)).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);verifySquareBase(squareBase,c,(ok,msg)=>assert.ok(ok,msg));}

const {squashFold,verifySquashFold}=await import("../src/content/reference-folds.js");
{const c=compileRecipe(squashFold);assert.ok(auditRecipe(c,Array.from({length:129},(_,i)=>i/128)).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);verifySquashFold(squashFold,c,(ok,msg)=>assert.ok(ok,msg));}

const {petalFold,birdBase,verifyPetalBase}=await import("../src/content/reference-folds.js");
for(const r of [petalFold,birdBase]){const c=compileRecipe(r);assert.ok(auditRecipe(c,Array.from({length:129},(_,i)=>i/128)).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);verifyPetalBase(r,c,(ok,msg)=>assert.ok(ok,msg));}

// Visual regression: internal mesh edges must not look like pre-existing creases.
const {referenceFoldModels}=await import("../src/content/reference-folds.js");
for(const r of referenceFoldModels){const m=createRecipeModel(r),first=m.scene(0,0,m.stepCameras[0]);assert.ok(!/data-edge="(?:fold|crease)"/.test(first),r.id+" initial mesh lines");assert.ok(/data-edge="boundary"/.test(first),r.id);assert.ok(/data-edge="fold"/.test(m.scene(0,.5,m.stepCameras[0])),r.id+" active crease");if(/valley|mountain|kite|cupboard|waterbomb|square|petal|bird/.test(r.id))assert.ok(/data-edge="crease"/.test(m.scene(1,1,m.stepCameras[1])),r.id+" unfolded crease memory");}

const {cranePreparation,verifyCranePreparation}=await import("../src/content/reference-folds.js");
{const c=compileRecipe(cranePreparation);assert.ok(auditRecipe(c).passed);assert.ok(auditContacts(c).passed);assert.ok(auditLayers(c).passed);verifyCranePreparation(cranePreparation,c,(ok,msg)=>assert.ok(ok,msg));}
