// size: 1500x2000
// out: comics/streaming/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
highlight(815,912,295,66);
['count by when it happened','a watermark says when a window is closed','late event? compute the window again','nobody acts within minutes? use a batch','check the stream with a batch']
  .forEach((t,i)=>{const y=480+i*160;ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(t,160,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('linh asked for live numbers. i have one question for her.',880,1420,{to:[350,head],size:48,maxW:500,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
