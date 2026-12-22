// size: 1500x2000
// out: comics/terminal/images/4-07-git-config.png
// kit: tools/comic-kit.js
// Reader gets: git stamps each saved snapshot with your name and email, and you set them once.
cCaption('git keeps the history of a project. first it needs to know who you are.',150,{size:62,maxW:1250});
let y=frame(80,340,1340,300,'terminal','set once');
text('$ git config --global user.name "An"',110,y+75,44,'start');
text('$ git config --global user.email "an@example.com"',110,y+150,44,'start');
text('--global: for every project on this computer',750,y+205,38,'middle',GREY);
arrow([[400,660],[380,720],[390,780]]);
rect(70,800,690,330);text('~/.gitconfig',430,865,46);line(70,890,760,890,{strokeWidth:2});
text('[user]',120,960,44,'start');text('name = An',180,1025,44,'start');text('email = an@example.com',180,1090,44,'start');
arrow([[772,965],[806,952],[845,965]]);
rect(852,800,580,330);text('commit',1142,860,40,'middle',GREY);text('Add daily report',1142,940,50);
highlight(902,1005,480,62);text('An, an@example.com',1142,1050,44);
text('a commit = one saved snapshot',1100,1190,40,'middle',GREY);
const gy=1920,s=0.65,head=gy-790*s;
person(600,gy,{s,mood:'happy'});cLabel('an',690,1730);
cBubble('every snapshot has my name on it.',1060,1370,{to:[625,head],size:48,maxW:460});
signature();
