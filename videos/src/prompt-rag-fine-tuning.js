// size: 1280x720
// out: videos/thumbs/prompt-rag-fine-tuning.png
// kit: tools/thumb-kit.js
// Reader gets: three ways to help a model: a note, a library or a school. The note comes first.
tWord('which one first?',640,185,148);
const B={strokeWidth:9,roughness:1};
highlight(62,262,300,330);
// a note, a shelf of books, a computer that went to school
add(rc.polygon([[85,290],[285,290],[340,345],[340,570],[85,570]],O({...B,fill:'none'})));line(285,290,285,345,B);line(285,345,340,345,B);
[395,450,505].forEach((y,i)=>line(125,y,i===2?230:298,y,{strokeWidth:9,roughness:1}));
rect(480,275,310,310,B);[378,481].forEach(y=>line(480,y,790,y,B));
[[275,378],[378,481],[481,585]].forEach(([a,b],r)=>{for(let i=0;i<6;i++){const h=62+((i*7+r*5)%4)*7;rect(498+i*47,b-6-h,34,h,{strokeWidth:6,roughness:0.8,...(((i+r)%3===0)?{fill:INK,fillStyle:'solid'}:{})});}});
rect(905,350,270,200,B);[990,1090].forEach(x=>ell(x,425,24,38,{fill:INK,fillStyle:'solid',strokeWidth:3}));curve([[985,482],[1040,512],[1095,482]],{strokeWidth:9});
line(1040,550,1040,590,B);line(960,594,1100,594,{strokeWidth:12,roughness:0.8});
add(rc.polygon([[1040,238],[1210,300],[1040,362],[870,300]],O({fill:INK,fillStyle:'solid',strokeWidth:5})));line(1192,306,1192,385,{strokeWidth:7});
tFrame();
