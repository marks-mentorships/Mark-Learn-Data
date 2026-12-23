// size: 1500x2000
// out: comics/data-modeling/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['three kinds of facts:\nper event, per period, per process','facts share the same dimensions','sum each fact first, then join the results',
  'many to many: a bridge, with weights for money','process, grain, dimensions, measures. then SQL.'];
highlight(300,595,635,66);
items.forEach((s,i)=>{const y=450+i*130+(i?60:0);ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});lines(s.split('\n'),160,y,50,62);});
const gy=1880,s=0.62,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('it always starts with the same question.',930,1320,{to:[370,head],size:50,maxW:440,think:true});
cLabel('an',330-95*s,gy-300*s,{side:'left'});
signature();
