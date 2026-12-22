// size: 1500x2000
// out: comics/git-github/images/1-02-final-v2.png
// kit: tools/comic-kit.js
// Reader gets: file copies named final_v2 do not tell you what changed, when or why.
const pg=(x,y,w,h)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});

cCaption('linh asks one question about monday\u2019s number. an has four files and no answer.',160,{size:62,maxW:1300});
frame(90,390,900,510,'editor','an\u2019s folder');
highlight(185,810,490,70);
['revenue.sql','revenue_v2.sql','revenue_final.sql','revenue_final_v2.sql'].forEach((n,i)=>{const y=505+i*108;
  pg(125,y-10,45,60);line(135,y+10,160,y+10,{strokeWidth:1.6});line(135,y+28,160,y+28,{strokeWidth:1.6});text(n,200,y+35,46,'start');});
rect(1060,520,340,250,{fill:'#fff',fillStyle:'solid'});line(1190,500,1270,535,{strokeWidth:10,stroke:GREY});
text('monday:',1230,630,52);text('1.35M?',1230,710,58);
const gy=1870,s=0.65,head=gy-790*s;
person(240,gy,{s,pose:'think',mood:'unsure',look:1});
person(1250,gy,{s,pose:'rest',mood:'unsure',look:-1});
cBubble('which file made this number? and what changed since?',430,1110,{to:[260,head],size:46,maxW:480});
cBubble('i changed something on friday. but what?',1080,1130,{to:[1240,head],size:46,maxW:420,think:true});
cLabel('linh',300,1700);cLabel('an',1190,1700,{side:'left'});
signature();
