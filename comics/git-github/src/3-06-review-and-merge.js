// size: 1500x2000
// out: comics/git-github/images/3-06-review-and-merge.png
// kit: tools/comic-kit.js
// Reader gets: a reviewer comments on the lines, the author pushes another commit to the same branch, and after approval the work is merged.
cCaption('tuan reads the change and asks for one thing. an answers with a commit.',130,{size:58,maxW:1250});
const b=frame(80,265,1340,500,'browser','files changed');
text('new_guests.sql',130,b+55,40,'start',GREY);
text('+select date(created_at) as day, count(*)',130,b+125,40,'start');
highlight(215,b+180,790,62);
rect(180,b+155,880,112,{strokeWidth:2.4});text('tuan: please name the count column',220,b+225,42,'start');
text('+from users',130,b+335,40,'start');text('+group by 1',130,b+395,40,'start');
text('count(*) as new_guests',130,825,44,'start');text('98bf6f8  "Name the count column"',130,885,40,'start',GREY);
rect(1030,805,320,95,{strokeWidth:4});text('approved',1190,870,52);
const t=frame(80,925,1340,230,'terminal');
text('$ gh pr merge add-new-guests --squash --delete-branch',130,t+62,38,'start');
text('b4b1139 Add new guests report (#1)',130,t+128,38,'start');text('on main',1370,t+128,38,'end',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'neutral',look:1});person(1260,gy,{s,mood:'happy',look:-1});
cLabel('tuan',195,gy-180,{side:'left'});cLabel('an',1300,gy-180);
cBubble('one small thing, then it is good.',370,1305,{to:[245,head],size:44,maxW:440});
cBubble('i pushed a commit. the pull request updated by itself.',1040,1300,{to:[1245,head],size:44,maxW:640});
signature();
