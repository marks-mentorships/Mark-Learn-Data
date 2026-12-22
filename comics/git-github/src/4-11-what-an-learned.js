// size: 1500x2000
// out: comics/git-github/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
highlight(140,668,1050,76);
['squash your own mess before you share it','never rewrite what others pulled','committed work can be found: git reflog','bisect finds the commit that broke it','github checks every push, and guards main']
  .forEach((t,i)=>{const y=420+i*150;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,170,y,48,'start');});
const gy=1800;
person(380,gy,{s:0.42,mood:'happy',look:1});person(980,gy,{s:0.5,pose:'wave',mood:'happy',look:-1});
cBubble('why did the number change?',420,1270,{to:[385,gy-790*0.42-6],size:46,maxW:400});
cBubble('let me show you the commit.',1080,1210,{to:[995,gy-790*0.5-6],size:46,maxW:400});
text('linh',380,gy+80,52);text('an',980,gy+80,52);
signature();
