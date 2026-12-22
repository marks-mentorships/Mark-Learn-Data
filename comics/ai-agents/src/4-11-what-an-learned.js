// size: 1500x2000
// out: comics/ai-agents/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's five ideas: ready-made or home-made is a trade-off, one run proves little, truth from SQL, grade the fact, read the failures.
text('chapter 4',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
highlight(110,515,800,80);
["same loop, your code or snowflake's: a trade-off",'one good answer proves little','let SQL give the true answer','grade the fact, not the words','include a join, and read every failure'].forEach((t,i)=>{const y=420+i*150;ell(95,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,130,y,50,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(750,gy,{s,pose:'wave',mood:'happy'});
cBubble('now i can say how often it is right.',1080,1225,{to:[780,head],size:46,maxW:520});
text('an',750,gy+75,56);
signature();
