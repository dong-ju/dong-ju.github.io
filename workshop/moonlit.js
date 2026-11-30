// Moonlit Forest: original paper relief, dimensions in mm. Shared cut paths for model, thumbnails and print.
export const project={id:"moonlit-forest",ko:"달빛 숲 — 입체 종이 조형",en:"Moonlit Forest — paper relief",width:160,height:160,depth:48,layerZ:[0,10,20,30,40],border:9,spacer:10,materialsKo:"160×160mm 두꺼운 색지 5장, 뒷판 1장, 10mm 간격재, 풀, 가위 또는 커팅 도구, 자",materialsEn:"Five 160×160 mm cardstock sheets, backing, 10 mm spacers, glue, scissors or cutting tool, ruler",steps:11};
const pts=(a)=>a.map(p=>p.join(",")).join(" ");
const polygon=(a)=>"M"+a.map(p=>p.join(" ")).join("L")+"Z";
const rectangle=(x,y,w,h)=>polygon([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
const root=rectangle(0,0,160,160),window=rectangle(9,9,142,142);
// Connected silhouette cutouts: top opening above a continuous ground profile. Trees grow out of ground.
function forest(trees,ground){const left=9,right=151,top=9;let line=[[left,top],[right,top],[right,ground[right]||ground.base]];let cursor=right;for(const t of [...trees].sort((a,b)=>b.x-a.x)){const{x,y,w}=t;const base=ground.base;const h=w*.65;const rightEdge=x+w; if(rightEdge>=cursor||x-w<=left)throw Error("overlapping tree");line.push([rightEdge,base],[x+w, y+h*2.9],[x+w*.61,y+h*2.9],[x+w*.78,y+h*1.9],[x+w*.36,y+h*1.9],[x+w*.49,y+h*.95],[x+w*.17,y+h*.95],[x,y],[x-w*.17,y+h*.95],[x-w*.49,y+h*.95],[x-w*.36,y+h*1.9],[x-w*.78,y+h*1.9],[x-w*.61,y+h*2.9],[x-w,y+h*2.9],[x-w,base]);cursor=x-w}line.push([left,ground[left]||ground.base]);return polygon(line)}
// Each frame is one connected sheet. Closed windows are removed; no floating islands.
const arch="M9 151V72Q9 9 80 9Q151 9 151 72V151Z";
const hills="M9 9H151V110Q128 92 109 108T68 116T9 99Z";
const ridge="M9 9H151V133L137 120 127 125 111 109 92 127 75 115 53 132 35 119 9 137Z";
const moon="M106 32a16 16 0 1 0 0 32a16 16 0 1 0 0-32Z";
export const layers=[
{id:"sky",ko:"밤하늘",en:"Night sky",color:"#293e50",hole:"",path:root},
{id:"moon",ko:"달과 능선",en:"Moon and ridge",color:"#617d87",hole:moon,path:root+" "+moon},
{id:"hills",ko:"겹쳐진 산 능선",en:"Layered hills",color:"#7c9c9c",hole:hills,path:root+" "+hills},
{id:"trees",ko:"중간 숲",en:"Middle forest",color:"#456c6c",hole:forest([{x:32,y:60,w:17},{x:77,y:81,w:15},{x:128,y:49,w:19}],{base:145}),path:""},
{id:"front",ko:"앞쪽 숲",en:"Foreground forest",color:"#234b46",hole:forest([{x:23,y:28,w:12},{x:60,y:91,w:15},{x:137,y:25,w:12}],{base:151}),path:""}
];
for(const l of layers)if(!l.path)l.path=root+" "+l.hole;
// Moon is a white disc fixed to the solid rear sheet, visible through the second layer's opening.
export const moonDisc={x:106,y:48,r:16,fill:"#f3dfaa"};
export const paperPath=(l)=>l.path;
export const stages=[{ko:"뒷판 준비",en:"Prepare backing",type:"base"},{ko:"달 붙이기",en:"Attach moon",type:"moon"},{ko:"첫 번째 간격재 붙이기",en:"Attach first spacers",type:"spacer",index:1},{ko:"달과 능선 층 올리기",en:"Place moon layer",type:"layer",index:1},{ko:"두 번째 간격재 붙이기",en:"Attach second spacers",type:"spacer",index:2},{ko:"산 능선 층 올리기",en:"Place hills",type:"layer",index:2},{ko:"세 번째 간격재 붙이기",en:"Attach third spacers",type:"spacer",index:3},{ko:"중간 숲 올리기",en:"Place middle forest",type:"layer",index:3},{ko:"네 번째 간격재 붙이기",en:"Attach fourth spacers",type:"spacer",index:4},{ko:"앞쪽 숲 올리기",en:"Place foreground",type:"layer",index:4},{ko:"완성품 확인",en:"Inspect the finished piece",type:"finish"}];
export function sheetSVG(l,{print=false}={}){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" '+(print?'width="160mm" height="160mm"':'')+'><path d="'+l.path+'" fill="'+(print?'#fff':l.color)+'" fill-rule="evenodd" stroke="'+(print?'#000':'none')+'" stroke-width=".25"/></svg>'}
export function printTemplate(){const list=layers.map((l,i)=>'<section><h1>'+String(i+1).padStart(2,"0")+' / '+l.ko+'</h1>'+sheetSVG(l,{print:true})+'<p>160 × 160 mm · 100% 크기로 인쇄 · 바깥선 및 안쪽 닫힌 윤곽을 자르세요.</p><svg xmlns="http://www.w3.org/2000/svg" width="50mm" height="5mm" viewBox="0 0 50 5"><path d="M0 0H50V5H0Z" fill="none" stroke="#000" stroke-width=".2"/></svg><p>위 길이가 50mm인지 확인.</p></section>').join("");return '<!doctype html><html lang="ko"><meta charset="utf-8"><title>달빛 숲 인쇄 도안</title><style>@page{size:A4;margin:14mm}body{font:13px system-ui;margin:0}section{break-after:page;page-break-after:always}section:last-child{break-after:auto}h1{font-size:17px}svg{display:block}p{margin:7px 0}</style>'+list+'</html>'}
export function finishedSVG(){let bg='<defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#e8e6de"/><stop offset="1" stop-color="#d4d7ce"/></linearGradient><filter id="shade" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="2.3" dy="3.1" stdDeviation="1.8" flood-color="#102a30" flood-opacity=".32"/></filter></defs><rect width="640" height="480" fill="url(#wall)"/><ellipse cx="322" cy="417" rx="176" ry="21" fill="#263e37" opacity=".11"/>';let model='<g transform="translate(119 28) scale(2.4)"><path d="M0 0L160 0L178 18L178 178L18 178L0 160Z" fill="#bab19d"/><path d="M0 0H160L178 18H18Z" fill="#e9dfcb"/><path d="M160 0L178 18V178L160 160Z" fill="#a39984"/><rect x="0" y="0" width="160" height="160" fill="#203a44"/>';
for(let i=0;i<layers.length;i++){let l=layers[i],o=(4-i)*2.3;model+='<g transform="translate('+o+' '+o+')" filter="url(#shade)"><path d="'+l.path+'" fill="'+l.color+'" fill-rule="evenodd"/>'+(i===0?'<circle cx="'+moonDisc.x+'" cy="'+moonDisc.y+'" r="'+moonDisc.r+'" fill="'+moonDisc.fill+'"/>':'')+'</g>'}return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><title>Moonlit Forest, generated from paper relief cut paths</title>'+bg+model+'<path d="M0 0H160V160H0Z M9 9V151H151V9Z" fill="#d9d0ba" fill-rule="evenodd"/></g></svg>'}
