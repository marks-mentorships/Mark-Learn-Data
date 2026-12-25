// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// Reader gets: the screens of the app use the app database. Questions over many rows use the warehouse. A small company can start with a read replica.
cCaption('start with the first one.\nadd the next when your questions grow.',130,{size:60,maxW:1300});
const bars=(x,y,w,h)=>{cyl(x,y,w,h,{strokeWidth:3.2});for(let i=0;i<4;i++)rect(x+16,y+h*0.32+i*h*0.14,w-32,h*0.1,{strokeWidth:2.4});};
const strips=(x,y,w,h)=>{cyl(x,y,w,h,{strokeWidth:3.2});for(let i=0;i<5;i++)rect(x+17+i*(w-28)/5,y+h*0.32,(w-28)/5-9,h*0.5,{strokeWidth:2.4});};
const card=(y,name,sub,why)=>{rect(60,y,1380,335,{strokeWidth:3.2});text(name,500,y+82,62,'start');
  text(sub,1405,y+80,40,'end');text('take this when',500,y+140,42,'start',GREY);why.forEach((l,i)=>text(l,500,y+202+i*60,48,'start'));};
card(290,'app database','whole rows',['a screen of the app shows','or changes one booking.']);bars(150,325,250,265);
card(655,'read replica','a read-only copy',['you are small, and a few','reports slow the app down.']);bars(85,725,145,190);bars(320,725,145,190);arrow([[240,825],[275,815],[310,825]],{strokeWidth:3});
highlight(490,1040,330,78);
card(1020,'warehouse','strips of columns',['many questions read many rows,','but only a few columns.']);strips(150,1055,250,265);
const gy=1880,s=0.56,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});
cBubble('a replica protects the app.\nbut a big sum still\nreads every page.',830,1610,{to:[282,head+75],size:50,maxW:760});
cLabel('an',280,gy-190*s);
signature();
