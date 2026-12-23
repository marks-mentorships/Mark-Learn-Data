// size: 1500x2000
// out: comics/dashboards/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
highlight(435,752,340,66);
['a tree splits a metric into parts that multiply back','follow the branch that moved most','a tree says where, not why','push one number, guard another','the question picks the chart, bars start at zero'].forEach((t,i)=>{const y=480+i*160;
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(t,160,y,46,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('good charts. all of them stuck on my laptop.',900,1430,{to:[360,head],size:48,maxW:520,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
