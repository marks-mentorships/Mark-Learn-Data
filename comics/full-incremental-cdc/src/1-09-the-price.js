// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-09-the-price.png
// kit: tools/comic-kit.js
// Reader gets: Postgres keeps the log until every replication slot has read it. A CDC reader that stops can fill the disk.
cCaption('what if the reader stops, and nobody sees it?',140,{size:64,maxW:1000});
text('the disk of the database',410,325,48);
cyl(90,350,640,1080,{strokeWidth:4});
// a pile of diaries, the oldest at the bottom
for(let i=0;i<11;i++){const old=i<3,y=1295-i*74,x=180+[0,14,-8,6,-12,10,0,-6,12,-4,8][i],o={strokeWidth:old?2:3.2,stroke:old?GREY:INK,fill:'#fff',fillStyle:'solid'};
  rect(x,y,460,64,o);for(let k=0;k<3;k++)ell(x,y+14+k*18,22,10,{strokeWidth:2,stroke:old?GREY:INK});}
text('not read: must stay',420,890,42);text('read: may go',410,1266,46,'middle',GREY);
// the bookmark
line(150,1143,860,1143,{stroke:BLUE,strokeWidth:6});
rect(860,1075,560,150,{strokeWidth:3.4});text('CDC stopped here',1140,1138,50);text('the slot: a bookmark',1140,1198,44);
highlight(940,440,390,120);text('210 MB',1135,535,110);
lines(['of log in the pile, after','1 million new rows'],1135,640,50,66,'middle');
text('measured with Postgres on',1135,780,40,'middle',GREY);text('one laptop, made-up bookings',1135,830,40,'middle',GREY);
const gy=1840,s=0.62,head=gy-790*s;
person(1290,gy-25,{s,mood:'unsure',look:-1});
cBubble('by default, Postgres\nsets no limit. i need an alarm\nbefore the disk is full.',700,1640,{to:[1232,head+95],size:46,maxW:800});
text('tuan',1290,gy+35,46);
signature();
