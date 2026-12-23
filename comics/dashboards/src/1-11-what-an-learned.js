// size: 1500x2000
// out: comics/dashboards/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
highlight(435,590,340,68);
['know what one row is before you count','one metric, one definition, one place','ratios: add first, divide at the end','distinct counts: count again, never add','compare equal periods, and show the zeros'].forEach((t,i)=>{const y=480+i*160;
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(t,160,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('the number is right. next, linh will ask why.',900,1430,{to:[360,head],size:48,maxW:620,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
