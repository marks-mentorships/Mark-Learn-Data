// size: 1500x2000
// out: comics/git-github/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,150,44,'middle',GREY);
cCaption('what an learned',270,{size:90});
highlight(150,585,880,70);
['git init: this folder now has a history','git add picks, git commit saves','a message says what and why','.gitignore keeps secrets and junk out','log, diff, blame and show answer questions'].forEach((l,i)=>{
  const y=480+i*155;ell(115,y-16,16,16,{fill:INK,fillStyle:'solid',strokeWidth:1});text(l,165,y,50,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('i deleted the old folder, final_v2 and all.',900,1380,{to:[370,head],size:48,maxW:440});
cLabel('an',390,1720);
signature();
