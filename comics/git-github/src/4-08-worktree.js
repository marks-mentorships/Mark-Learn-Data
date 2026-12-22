// size: 1500x2000
// out: comics/git-github/images/4-08-worktree.png
// kit: tools/comic-kit.js
// Reader gets: git worktree gives you a second folder with another branch, so half-done work stays where it is.
cCaption('an is halfway through a report. bao presents in ten minutes and needs a fix.',140,{size:60});
const lift=(from,dy)=>[...svg.children].slice(from).forEach(e=>e.setAttribute('transform',`translate(0 ${dy})`));
const n0=svg.children.length;
rect(450,320,600,110);text('one history (.git)',750,392,50);
line(600,430,390,500);line(900,430,1110,500);
highlight(975,528,270,62);
[[390,'~/booking-reports','on add-ratings','ratings.sql','half done'],[1110,'~/fix-hosts','on fix-hosts','hosts.sql','fix here']].forEach(([x,d,b,f,n])=>{
  line(x-310,500,x-310,468);line(x-310,468,x-170,468);line(x-170,468,x-140,500);
  rect(x-310,500,620,340);text(d,x,575,46);text(b,x,635,40,'middle',GREY);
  rect(x-160,670,320,140,{strokeWidth:2.4});text(f,x,728,44);text(n,x,785,40,'middle',GREY);});
text('$ git worktree add -b fix-hosts ../fix-hosts main',90,900,42,'start');
text('and, after the merge:',90,960,38,'start',GREY);
text('$ git worktree remove ../fix-hosts',90,1020,42,'start');
lift(n0,-50);const n1=svg.children.length;
rect(960,910,480,210,{strokeWidth:2.4});
['short names an set up','git st = git status -sb','git lg = git log --oneline','--graph --all'].forEach((l,i)=>text(l,i<3?985:1105,960+i*46,i?38:40,'start',i?INK:GREY));
lift(n1,-22);
const gy=1880,s=0.46,head=gy-790*s;
person(280,gy,{s,mood:'unsure',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cBubble('the hosts list is not sorted!',390,1270,{to:[285,head-6],size:46,maxW:420});
cBubble('second folder, second branch. my draft stays open.',1050,1290,{to:[1145,head-6],size:44,maxW:620});
cLabel('bao',220,1730,{side:'left'});cLabel('an',1210,1730);
signature();
