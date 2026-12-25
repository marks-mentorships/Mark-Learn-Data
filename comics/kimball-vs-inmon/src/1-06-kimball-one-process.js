// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-06-kimball-one-process.png
// kit: tools/comic-kit.js
// Reader gets: Kimball starts with one business process, such as bookings, as one star schema that people can use right away; then the next process, then the next.
cCaption('Kimball: take one process. build its star,\nuse it, then add the next.',140,{size:60,maxW:1400});
const D={stroke:GREY,strokeLineDash:[14,12]};
const starK=(x,y,n,o,c)=>{[[-135,-105,'date'],[135,-105,'guest'],[0,110,'listing']].forEach(([a,b,t])=>{line(x,y,x+a,y+b,{strokeWidth:2.8,...o});rect(x+a-75,y+b-33,150,66,{strokeWidth:2.8,...o,fill:'#fff',fillStyle:'solid'});text(t,x+a,y+b+13,40,'middle',c);});
  rect(x-170,y-45,340,90,{strokeWidth:3.2,...o,fill:'#fff',fillStyle:'solid'});text(n,x,y+15,44,'middle',c);};
// the stairs
line(40,1050,520,1050,{strokeWidth:4});line(520,1050,520,860,{strokeWidth:4});line(520,860,980,860,{strokeWidth:4});line(980,860,980,670,{strokeWidth:4});line(980,670,1460,670,{strokeWidth:4});
starK(275,890,'fct_bookings',{},INK);starK(750,700,'fct_payments',D,GREY);starK(1220,510,'fct_reviews',D,GREY);
highlight(105,1077,340,64);
text('1. bookings',275,1125,50);text('400 rows, in use',275,1188,42);
text('2. payments',750,935,50);text('563 rows, next',750,998,42,'middle',GREY);
text('3. reviews',1220,745,50);text('181 rows, later',1220,808,42,'middle',GREY);
const gy=1870,s=0.65,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});person(1260,gy,{s,mood:'happy',look:-1});
cBubble('i can ask my first\nquestion after step 1?',760,1290,{to:[265,head+40],size:48,maxW:800});
cBubble('yes. the other stars\ncome one by one.',760,1660,{to:[1195,head+80],size:48,maxW:800});
cLabel('linh',210+75*s,gy-200*s);cLabel('an',1260+75*s,gy-250*s);
signature();
