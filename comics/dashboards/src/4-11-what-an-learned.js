// size: 1500x2000
// out: comics/dashboards/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
highlight(845,430,255,68);
['wrong numbers are silent, so test them','a good test fails when the code is broken','compare saved numbers with the source','show the data\u2019s date, its meaning and its owner','judge a tool by your team, not by its demo'].forEach((t,i)=>{const y=480+i*160;
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(t,160,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('i think i can take a day off.',900,1430,{to:[360,head],size:48,maxW:500,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
