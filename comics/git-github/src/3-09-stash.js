// size: 1500x2000
// out: comics/git-github/images/3-09-stash.png
// kit: tools/comic-kit.js
// Reader gets: git stash puts half-done edits on a shelf so you can switch branches, and git stash pop brings them back.
cCaption('an is halfway through a report when tuan needs a quick fix on another branch.',140,{size:60,maxW:1250});
const step=(n,cmd,note,x,y)=>{ell(x,y-14,70,70,{strokeWidth:2.6});text(n,x,y,42);text(cmd,x+55,y,42,'start');if(note)text(note,x+55,y+60,38,'start',GREY);};
step('1','$ git stash','the folder is clean',130,400);
step('2','$ git switch main','branch, fix, pull request #5',790,400);
step('3','$ git switch add-refunds','',790,990);
step('4','$ git stash pop','the edit is back',130,990);
highlight(355,675,800,66);
rect(330,610,850,220);text('stash@{0}: WIP on add-refunds: 0c00b0b',755,720,40);text('Add refunds report',755,785,40);
// wooden shelf
rect(250,835,1010,40,{strokeWidth:3});line(290,855,700,852,{strokeWidth:1.4});line(820,860,1220,857,{strokeWidth:1.4});
[310,1200].forEach(x=>{line(x,875,x,940);line(x,940,x+(x<700?60:-60),877);});
text('a brand new file stays behind. add -u to take it too.',750,1140,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'unsure',look:1});person(1240,gy,{s,mood:'happy',look:-1});
cLabel('tuan',215,gy-200,{side:'left'});cLabel('an',1285,gy-200);
cBubble('can you fix the readme now?',390,1290,{to:[275,head],size:44,maxW:440});
cBubble('one minute. i\u2019ll put this on the shelf.',1100,1290,{to:[1230,head],size:44,maxW:500});
signature();
