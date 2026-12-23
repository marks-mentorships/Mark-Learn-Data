// size: 1500x2000
// out: comics/sql/images/5-01-one-row-per-what.png
// kit: tools/comic-kit.js
// Reader gets: five habits catch most wrong numbers, and an now asks them of everyone else.
cCaption('epilogue: hoa brings a number that looks too good',150,{size:64,maxW:1200});
rect(160,340,1180,590,{strokeWidth:4});
text('five habits',W/2,430,60);line(560,455,940,455,{strokeWidth:2.6});
highlight(276,490,510,70);
['1  one row per what?','2  count before and after a join','3  what does NULL do here?','4  >= the start, < the next start','5  break the ties']
  .forEach((v,i)=>text(v,290,540+i*84,48,'start'));
const gy=1870,s=0.62,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1,pose:'point',to:[340,1590]});
rect(345,1520,250,170,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
lines(['474 guests','stayed','with us!'],470,1570,40,46,'middle');
person(940,gy,{s,mood:'happy',look:-1});
person(1340,gy-30,{s:0.45,mood:'happy',look:-1});
text('hoa',230,1925,44);text('an',940,1925,44);text('tuan',1340,1885,44);
cBubble('474 guests! can i post it?',302,1150,{to:[240,head],size:44,maxW:360});
cBubble('one row per what? let\u2019s count again.',825,1160,{to:[930,head],size:44,maxW:400});
cBubble('372. i remember that one.',1270,1245,{to:[1340,1840-790*0.45],size:40,maxW:240,think:true});
signature();
