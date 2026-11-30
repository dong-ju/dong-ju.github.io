import {origamiResearch} from "./origami-research.js?v=10";
// User-facing categories ordered by familiarity and play value, separate from technique/research families.
export const foldCategories=[
["boats","배","Boats","boat",["watercraft"],"종이배,쌍둥이배,보물선,요술배,돛단배,노 젓는 보트,종이 범선"],
["planes","비행기","Airplanes","paper",["aircraft"],"기본 종이비행기,제비 비행기,배꼽 비행기,오징어 비행기,종이 부메랑 비행기,곡예 비행기"],
["tops","팽이","Spinning tops","top",[],"한 장 종이 팽이,두 장 결합 팽이,세 장 조립 팽이,별날개 팽이,육각 팽이,바람 팽이,회전 원반,손잡이 팽이"],
["minicars","미니카","Mini cars","car",["vehicles"],"한 장 미니카,기본 경주 미니카,넓은 차체 미니카,쐐기형 미니카,날개형 미니카,합체 미니카,접이식 미니카,슬라이딩 미니카"],
["toys","장난감","Toys","toy",["kinetic"],"딱지,동서남북,종이 풍선,종이 부메랑,손가락 인형,입이 움직이는 인형,종이 카메라,종이 공,변신 링,움직이는 종이 로봇"],
["flowers","꽃","Flowers","flower",["flowers"],"꽃줄기와 잎,한 송이 꽃다발,꽃 바구니,입체 꽃 화환"],
["animals","동물","Animals","animal",["mammals","small-mammals","reptiles"],"풍선 토끼,폴짝 개구리,입체 강아지,입체 고양이"],
["birds","새","Birds","bird",["birds","bird-detail"],"종이학,날갯짓 학,날개 펼친 학,입체 비둘기"],
["dinosaurs","공룡·상상 동물","Dinosaurs & fantasy","dino",["prehistoric","fantasy"],"알에서 나온 공룡,날개 펼친 용"],
["sea","바다 동물","Sea animals","fish",["marine","marine-invert"],"풍선 금붕어,입체 열대어"],
["bugs","곤충","Insects","butterfly",["insects","arthropods"],"날갯짓 나비"],
["space","로켓·우주","Rockets & space","rocket",["space"],"종이 로켓,우주 왕복선 모형"],
["gifts","상자·선물","Boxes & gifts","cube",["containers"],"꽃잎 선물 상자,학 장식 상자,종이 선물 봉투"],
["plants","나무·과일","Plants & fruit","leaf",["botanical","food"],"입체 크리스마스트리,과일 바구니"],
["decor","장식·패션","Decor & fashion","star",["decor"],"입체 별 장식,종이 팔찌 장식"],
["buildings","집·가구","Houses & furniture","house",["architecture"],"종이 의자,종이 테이블,접이식 피아노"],
["geometry","입체·기하학","Geometric forms","cube",["polyhedra","tessellation"],""],
["figures","인물","Figures","figure",["human"],""]
].map(([id,ko,en,icon,families,starter])=>({id,ko,en,icon,families,starter:starter?starter.split(","):[]}));
const familyToCategory=new Map(foldCategories.flatMap(c=>c.families.map(f=>[f,c.id])));
export function classify(r){if(r.family==="kinetic"&&/팽이|회전 링|회전 원통|나선 회전/.test(r.subject))return "tops";return familyToCategory.get(r.family)||"geometry"}
const originalNames=new Set(origamiResearch.map(r=>r.subject));
const starters=foldCategories.flatMap(c=>c.starter.filter(s=>!originalNames.has(s)).map((subject,i)=>({id:"ori-priority-"+c.id+"-"+String(i+1).padStart(3,"0"),subject,ko:subject,category:"origami",group:c.id,status:"research",geometry:"pending",art:"pending",rights:"pending",physical:"pending",priority:1})));
export const foldResearch=[...starters,...origamiResearch.map(r=>({...r,group:classify(r),priority:foldCategories.find(c=>c.id===classify(r)).starter.includes(r.subject)?1:2}))];
export const recipeGroups={"plane":"planes","wave-screen":"geometry","origami-005":"boats","origami-007":"gifts","origami-009":"birds","origami-010":"flowers"};
export const groupOf=r=>r.group||recipeGroups[r.id]||"geometry";
