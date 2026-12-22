// size: 1500x2000
// out: comics/git-github/images/2-10-resolve.png
// kit: tools/comic-kit.js
// Reader gets: to resolve a conflict you edit the file, remove the three markers, git add it and commit.
cCaption('they agree: revenue is paid orders. pending gets a report of its own.',140,{size:60});
highlight(1085,418,170,70);
text('1  edit revenue.sql',80,330,46,'start');
rect(80,360,700,210,{strokeWidth:2.8});
['select sum(amount) as revenue','from orders','where status = \'paid\''].forEach((l,i)=>text(l,110,420+i*58,40,'start'));
text('no markers left',430,625,40,'middle',GREY);
text('2  $ git add revenue.sql',80,720,46,'start');
text('3  $ git commit --no-edit',80,810,46,'start');
text('[main 9490ad0] Merge branch \'with-pending\'',140,870,40,'start',GREY);
const res=(y,n,v)=>{rect(930,y,480,170,{strokeWidth:2.8});text(n,1170,y+55,40,'middle',GREY);text(v,1170,y+128,60);};
res(350,'revenue.sql','1.20M'); res(560,'pending_orders.sql','0.15M');
text('lost? git merge --abort puts everything back.',620,1945,40,'middle',GREY);
const gy=1850,s=0.6,head=gy-790*s;
person(270,gy,{s,pose:'wave',mood:'happy',look:1});
person(1220,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('an',315,gy-190); cLabel('bao',1175,gy-190,{side:'left'});
cBubble('0.15M pending. that is all i wanted.',1070,1090,{to:[1215,head-4],size:48,maxW:440});
cBubble('nothing was broken. git just asked a question.',420,1130,{to:[290,head-4],size:48,maxW:460});
signature();
