// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-01-three-questions.png
// kit: tools/comic-kit.js
// Reader gets: one home has had three prices, so people ask three questions: what is it now, what was it before, and what was it on 4 January? a table that changes now and then like this is a slowly changing dimension (SCD).
cCaption('one home, three prices, and three questions about them.',140,{size:64,maxW:1100});
line(250,560,750,310,{strokeWidth:4});line(750,310,1250,560,{strokeWidth:4});line(250,560,1250,560,{strokeWidth:3.2});
text('Train Street Flat',750,500,60);
line(330,565,330,985);line(1170,565,1170,985);line(230,985,1270,985);
rect(400,610,700,325,{strokeWidth:3});
[['600,000','from 2019-10-26'],['700,000','from 2020-02-01'],['900,000','from 2020-05-20']].forEach(([p,d],i)=>{const y=692+i*96,old=i<2;
  text(p,690,y,i<2?52:64,'end',old?GREY:INK);text(d,1070,y,40,'end',GREY);if(old)line(480,y-14,700,y-20,{strokeWidth:4});});
cCaption('a table of things that change now and then is called a slowly changing dimension, or SCD.',1040,{size:42,maxW:1150,color:GREY});
const gy=1790,s=0.41,head=gy-790*s;
person(260,gy,{s,mood:'neutral',look:1});person(750,gy,{s,mood:'neutral'});person(1220,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('what is it now?',260,1258,{to:[265,head-6],size:46,maxW:300});
cBubble('what was it before?',750,1258,{to:[752,head-6],size:46,maxW:300});
cBubble('what was it on 4 january?',1215,1258,{to:[1220,head-6],size:46,maxW:320});
text('bao, sales',260,1852,42);text('linh, founder',750,1852,42);text('hoa, marketing',1220,1852,42);
signature();
