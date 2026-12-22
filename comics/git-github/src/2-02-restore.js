// size: 1500x2000
// out: comics/git-github/images/2-02-restore.png
// kit: tools/comic-kit.js
// Reader gets: git restore throws away an edit you have not staged, and git restore --staged takes a file out of the staging area but keeps the edit.
const gCells=(x,y,l,r)=>{[l,r].forEach((v,i)=>{rect(x+i*190,y,110,70,{strokeWidth:2.6});if(v)text(v,x+i*190+55,y+49,42);});};
cCaption('a bad edit in one file, and the wrong file staged. one command, two forms.',140,{size:60});
highlight(1020,572,340,62);
text('revenue.sql',90,330,40,'start');
rect(90,350,780,90,{strokeWidth:2.6}); text('select sum(amunt) as revenue',120,408,40,'start');
text('$ git restore revenue.sql',120,515,44,'start');
arrow([[840,455],[865,505],[840,555]],{strokeWidth:2.6});
rect(90,570,780,90,{strokeWidth:2.6}); text('select sum(amount) as revenue',120,628,40,'start');
text('the edit is',1190,560,46); text('gone for good',1190,618,46);
line(80,725,1420,725,{strokeWidth:1.8,stroke:GREY});
text('staged',625,800,38,'middle',GREY); text('not staged',815,800,38,'middle',GREY);
text('daily_bookings.sql',90,870,42,'start'); gCells(570,825,'M','');
text('$ git restore --staged daily_bookings.sql',90,995,44,'start');
text('daily_bookings.sql',90,1095,42,'start'); gCells(570,1050,'','M');
text('the edit stays',1190,1070,46); text('in the file',1190,1128,46);
const gy=1870,s=0.65,head=gy-790*s;
person(1190,gy,{s,pose:'point',mood:'happy',look:-1,to:[1000,1450]});
cLabel('an',1240,gy-170);
cBubble('git status even prints the right command as a hint.',540,1400,{to:[1150,head-4],size:48,maxW:520});
signature();
