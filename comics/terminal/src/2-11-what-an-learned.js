// size: 1500x2000
// out: comics/terminal/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
highlight(162,1032,124,66);
['cp keeps the original, mv does not','rm has no undo: run ls first','> replaces, >> adds','grep looks inside files, find looks for files','pipes join small commands. sort before uniq']
  .forEach((a,i)=>{const y=440+i*160;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(a,170,y,50,'start');});
const gy=1880,s=0.65,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('that line was long. i don\u2019t want to type it every day.',900,1420,{to:[350,head+10],size:46,maxW:480,think:true});
cLabel('an',250,1700,{side:'left'});
signature();
