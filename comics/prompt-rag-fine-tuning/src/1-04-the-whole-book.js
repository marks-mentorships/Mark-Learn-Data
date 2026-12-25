// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-04-the-whole-book.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: a small house book fits into the prompt whole, a very big one does not fit into the context window, and every question would carry all of it again.
cCaption('24 homes: the whole house book fits.\n24,000 homes: it does not.',130,{size:64});
// the tower: 24 books with 1,000 pages each, 52px a book
const dash=(x,y,w,h)=>rect(x,y,w,h,{strokeWidth:3,strokeLineDash:[18,12],roughness:0.6});
const y0=1640,bh=52;
for(let i=0;i<24;i++){const dx=[0,14,-8,6,-14,10][i%6];rect(930+dx,y0-(i+1)*bh,350,bh-3,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8,roughness:1.1});
  line(952+dx,y0-(i+1)*bh+8,952+dx,y0-i*bh-10,{strokeWidth:2,stroke:GREY});}
text('1,000 pages',1115,y0-20,38);text('1,000 pages',1108,y0-23*bh-20,38);
dash(880,y0-150,450,162);
text('24,000 pages',1105,1715,50);
// the thin booklet in a box of the same size
highlight(170,872,370,34);
rect(180,880,350,16,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
dash(130,748,450,162);
text('24 pages',355,970,50);
text('a made-up house book,',60,400,44,'start');text('one page per home',60,458,44,'start');
lines(['the box: the context window,','what one prompt can hold.','a drawing, not a real limit'],60,570,40,54,'start',GREY);
const gy=1870,s=0.7;
person(190,gy,{s,look:1,mood:'unsure'});text('tuan, engineer',300,gy-20,44,'start');
cBubble('every question would carry the whole book again.',490,1215,{to:[246,gy-655*s],size:46,maxW:470});
signature();
