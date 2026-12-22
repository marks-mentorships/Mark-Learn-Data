// size: 1500x2000
// out: comics/git-github/images/1-04-git-init.png
// kit: tools/comic-kit.js
// Reader gets: git init turns a folder into a repo by adding a hidden .git folder, and git status tells you where you stand.
const pg=(x,y,w,h)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});

cCaption('an starts a clean folder and makes it a repo. git watches, but nothing is saved yet.',140,{size:60,maxW:1200});
frame(100,345,1300,690,'terminal');
highlight(130,752,350,55);
[['$ cd ~/booking-reports'],['$ git init'],['Initialized empty Git repository in',1],['/Users/an/booking-reports/.git/',1,80],['$ git status'],['On branch main',1],['No commits yet',2],['Untracked files:',1],
 ['bookings_by_city.sql',1,80],['daily_bookings.sql',1,80],['notes.txt',1,80]].forEach(([t,c,dx],i)=>text(t,140+(dx||0),464+i*55,40,'start',c===1?GREY:INK));
line(80,1165,80,1125);line(80,1125,270,1125);line(270,1125,300,1165);rect(80,1165,750,620,{strokeWidth:3.2});
['daily_bookings.sql','bookings_by_city.sql','notes.txt'].forEach((n,i)=>{const y=1210+i*105;pg(130,y,520,80);text(n,390,y+54,42);});
rect(130,1545,650,200,{strokeLineDash:[14,10],disableMultiStroke:true,strokeWidth:3});
text('.git',455,1630,60);text('the history lives here',455,1700,42,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(1150,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('untracked means git sees the file but does not follow it.',1140,1228,{to:[1150,head],size:44,maxW:440});
cLabel('an',1200,1720);
signature();
