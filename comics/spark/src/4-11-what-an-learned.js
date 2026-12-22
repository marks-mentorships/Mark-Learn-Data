// size: 1500x2000
// out: comics/spark/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
rect(90,330,1320,810,{strokeWidth:3});
highlight(230,425,715,76);
['change one thing, then look','more cores means less room per task','spill means a task needs more room','one small table? broadcast it','the same big join every day? bucket it'].forEach((t,i)=>{const y=480+i*140;
  curve([[145,y-18],[163,y],[198,y-45]],{strokeWidth:4});text((i+1)+'  '+t,250,y,50,'start');});
const gy=1820,s=0.62,head=gy-790*s;
person(600,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('now i can answer linh.',1030,1300,{to:[630,head],size:50,maxW:420});
text('an',600,gy+100,56);
signature();
