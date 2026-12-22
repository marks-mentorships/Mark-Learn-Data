// size: 1500x2000
// out: comics/snowflake/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's ideas in five lines: share without copying, open files, AI costs per row, plan before deploy, let the account watch itself.
text('chapter 4',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
rect(110,310,1280,850);
highlight(200,859,555,66);
["share live data, don't send copies","open files keep other tools welcome","ai functions cost tokens on every row","plan first, then deploy","alerts and logs watch when i can't"].forEach((t,i)=>{
  const y=450+i*150;ell(175,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,215,y,52,'start');});
const gy=1830,s=0.7;
person(750,gy,{s,pose:'rest',mood:'happy'});
cLabel('an',815,gy-220);
signature();
