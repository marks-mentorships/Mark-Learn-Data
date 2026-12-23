// size: 1500x2000
// out: comics/ingestion/images/2-07-which-column-moves.png
// kit: tools/comic-kit.js
// Reader gets: to find changes, follow the column that moves whenever a row changes: updated_at, not id or created_at.
cCaption('fetch only what changed. but how do you see a change?',150,{size:60});
text('booking 401',460,335,46);
const card=(y,day,v)=>{text(day,130,y-18,44,'start');rect(130,y,700,300);
  ['id','status','created_at','updated_at'].forEach((k,i)=>{const ry=y+55+i*72;
    text(k,160,ry,40,'start',GREY);text(v[i],392,ry,40,'start');if(i<3)line(130,ry+22,830,ry+22,{strokeWidth:1.6,stroke:GREY});});};
highlight(382,1020,405,58);
card(410,'day 1',['401','paid','2020-01-09T08:30:00Z','2020-01-09T08:30:00Z']);
card(790,'day 2',['401','cancelled','2020-01-09T08:30:00Z','2020-01-11T01:00:00Z']);
arrow([[130,681],[65,760],[55,940],[65,1040],[122,1061]],{stroke:BLUE,strokeWidth:3.4});
[845,989].forEach(y=>{line(840,y-12,872,y-12,{strokeWidth:2.4});text('never moves',890,y,40,'start');});
line(840,1049,872,1049,{strokeWidth:2.4});
lines(['moves with every change:','our cursor field'],890,1061,40,52);
const gy=1890,s=0.45,head=gy-790*s;
person(270,gy,{s,mood:'happy',look:1});
person(1220,gy,{s,mood:'happy',look:-1});
rect(312,gy-330,34,62,{strokeWidth:2.6}); line(320,gy-279,338,gy-279,{strokeWidth:2});
cLabel('bao',230,gy-150,{side:'left'}); cLabel('an',1260,gy-150);
cBubble('booking 401 called. they cancelled.',410,1290,{to:[275,head],size:46,maxW:420});
cBubble('with created_at, i would never have noticed.',1070,1290,{to:[1215,head],size:46,maxW:580});
signature();
