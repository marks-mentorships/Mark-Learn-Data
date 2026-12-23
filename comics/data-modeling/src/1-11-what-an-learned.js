// size: 1500x2000
// out: comics/data-modeling/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['a model is a second copy, made for questions','grain: say one row per what, then test it','a fact is what happened, a dimension describes it',
  'measures add up, attributes group, keys join','a star: one fact, every dimension one join away'];
highlight(390,556,455,66);
items.forEach((s,i)=>{const y=480+i*130;ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,160,y,50,'start');});
const gy=1880,s=0.62,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('it answers. but are the numbers right?',930,1320,{to:[370,head],size:50,maxW:440,think:true});
cLabel('an',330-95*s,gy-300*s,{side:'left'});
signature();
