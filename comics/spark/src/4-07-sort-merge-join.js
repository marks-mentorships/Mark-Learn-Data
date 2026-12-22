// size: 1500x2000
// out: comics/spark/images/4-07-sort-merge-join.png
// kit: tools/comic-kit.js
// Reader gets: to join two big tables, spark shuffles both by the key, sorts both, and then walks down them together.
cCaption('bao wants the amount paid for each booking. two big tables must meet.',150,{size:62});
[['1 shuffle both','by booking'],['2 sort both'],['3 walk down','together']].forEach((t,i)=>{const x=80+i*480;
  rect(x,340,380,140,{strokeWidth:2.8});lines(t,x+190,t.length>1?398:425,42,52,'middle');
  if(i<2)arrow([[x+390,410],[x+430,406],[x+470,410]]);});
highlight(515,557,470,72);
text('SortMergeJoin',W/2,610,56);
text('bookings',190,702,46); text('payments',610,702,46); text('result',1200,702,46);
[[43,790],[44,880]].forEach(([k,y],i)=>{text(String(k),190,y,52);text(['43 | 60','44 | 35'][i],610,y,52);
  line(290,y-18,490,y-18,{strokeWidth:2.8});text(['43 | 60','44 | 35'][i],1200,y,52);});
text('45',190,970,52,'middle',GREY); text('not paid yet',300,970,42,'start',GREY);
rect(100,730,180,270,{strokeWidth:2.4}); rect(500,730,220,180,{strokeWidth:2.4}); rect(1090,730,220,180,{strokeWidth:2.4});
arrow([[755,820],[900,810],[1060,820]]);
const gy=1900,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'think',look:1}); person(1140,gy,{s,mood:'happy',look:-1});
cLabel('bao',280,gy-170,{side:'left'}); cLabel('an',1190,gy-170);
cBubble('can you match 100 million rows?',390,1180,{to:[335,head],size:50,maxW:440});
cBubble('yes. sorted lists need only one pass.',1080,1180,{to:[1140,head],size:48,maxW:480});
signature();
