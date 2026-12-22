// size: 1500x2000
// out: comics/git-github/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['origin is the shared copy','fetch looks, pull also merges','rejected? pull, then push','branch, pull request, review, merge','stash pauses work, rebase catches\nup with main'];
let y=450;
items.forEach((s,i)=>{const ls=cWrap(s,1250,48);
  if(i===3)highlight(150,y-48,800,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,48,'start'));y+=ls.length*62+75;});
const gy=1830,s=0.53,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});person(1170,gy,{s,pose:'wave',mood:'happy',look:-1});
text('an',330,gy+75,48);text('tuan',1170,gy+75,48);
cBubble('now let\u2019s clean up how you commit.',870,1200,{to:[1150,head],size:46,maxW:460});
signature();
