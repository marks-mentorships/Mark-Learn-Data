// size: 1500x2000
// out: comics/terraform/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['the state ties your code to the real thing','it can hold secrets. never in git','moved: new name, same thing','variables go in, outputs come out','for_each: one block, many named copies'];
highlight(628,592,272,66);
items.forEach((t,i)=>{const y=480+i*160;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,170,y,50,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('enough text files. can it run a database?',900,1440,{to:[380,head+20],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
