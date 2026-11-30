// Workshop catalog. Planned recipes are not published instructions.
export const categories=[
["origami","종이접기","Origami","paper","#DCE9D9",["종이비행기","종이배","종이 상자"],["Paper airplane","Paper boat","Paper box"]],
["papercraft","종이 모형","Paper models","cube","#DDE9EF",["정육면체","작은 집","자동차"],["Cube","Little house","Car"]],
["cutting","종이 오리기","Paper cutting","cut","#F4E3D6",["하트","나뭇잎","눈꽃"],["Heart","Leaf","Snowflake"]],
["paperdecor","종이 꾸미기","Paper art","flower","#EEDDE7",["종이 고리","입체 꽃","팝업 카드"],["Paper chain","Paper flower","Pop-up card"]],
["clay","점토 공작","Clay","clay","#F0DDC6",["나뭇잎","거북이","공룡"],["Leaf","Turtle","Dinosaur"]],
["blocks","블록 조립","Building blocks","blocks","#E1E7F4",["색상 탑","트럭","다리"],["Color tower","Truck","Bridge"]],
["wood","나무 공작","Woodcraft","wood","#E9DFC9",["그림틀","자동차","풍차"],["Picture frame","Car","Windmill"]],
["beads","비즈 공작","Beads","beads","#E5DEF4",["팔찌","꽃 장식","입체 동물"],["Bracelet","Flower ornament","3D animal"]],
["knots","실과 매듭","Thread & knots","thread","#DFE9E5",["기본 매듭","책갈피","매듭 가방"],["Basic knot","Bookmark","Knotted bag"]],
["knitting","뜨개질","Knitting & crochet","thread","#F0E0DC",["사슬 뜨기","뜨개 꽃","동물 인형"],["Chain stitch","Crochet flower","Animal doll"]],
["fabric","천 공작","Fabric crafts","fabric","#E6E0EF",["펠트 꽃","작은 인형","가방"],["Felt flower","Small doll","Bag"]],
["recycle","재활용 공작","Recycled crafts","cube","#DEE8D8",["연필꽂이","자동차","작은 무대"],["Pencil holder","Car","Small stage"]],
["science","과학 공작","Science crafts","science","#E1E8F3",["바람개비","고무줄 자동차","움직이는 장난감"],["Pinwheel","Rubber-band car","Moving toy"]],
["electronics","전자 공작","Electronics","science","#E0EAE4",["LED 조명","모터 모형","조명 도시"],["LED light","Motor model","Light-up city"]],
["miniature","미니어처","Miniatures","house","#EEE2D4",["작은 책","작은 의자","골목 모형"],["Mini book","Tiny chair","Street model"]],
["nature","자연물 공작","Nature crafts","leaf","#DDE9D2",["잎 찍기","압화 카드","입체 정원"],["Leaf print","Pressed flower card","Mini garden"]],
["balloon","풍선 공작","Balloon crafts","balloon","#F4DFE1",["풍선 고리","꽃","복합 장식"],["Balloon ring","Flower","Balloon sculpture"]],
["drawing","그림 그리기","Drawing","draw","#F1E8D1",["사과","물고기","원근 풍경"],["Apple","Fish","Perspective landscape"]]
].map(([id,ko,en,icon,color,k,e])=>({id,ko,en,icon,color,recipes:k.map((ko,i)=>({id:id==="origami"&&i===0?"plane":id+"-"+(i+1),category:id,ko,en:e[i],level:i+1,status:id==="origami"&&i===0?"trial":"planned"}))}));
export const recipes=categories.flatMap(c=>c.recipes);
export const findRecipe=id=>recipes.find(r=>r.id===id);
export const findCategory=id=>categories.find(c=>c.id===id);
