// size: 1500x2000
// out: comics/terminal/images/4-04-code-dot.png
// kit: tools/comic-kit.js
// Reader gets: code . opens the folder you are standing in inside VS Code.
cCaption('for bigger edits, open the whole folder in an editor.',150,{size:64,maxW:1200});
let y=frame(80,330,780,200,'terminal','~/homestay');
highlight(150,y+35,175,66);text('$ code .',110,y+80,46,'start');
text('the dot: this folder',420,y+80,40,'start',GREY);
arrow([[870,440],[1010,480],[1060,590]],{stroke:BLUE});
y=frame(60,610,1380,500,'editor','homestay');
rect(1150,625,170,42,{strokeWidth:2});text('VS Code',1235,658,38);
line(380,y,380,1110,{strokeWidth:2});
lines(['exports','reports','scripts','sheets','README.txt','server.log'],90,y+65,40,64);
text('#!/usr/bin/env bash',410,y+90,40,'start');text('cd ~/homestay/exports/2020',410,y+170,40,'start');
text('cut -d, -f4 bookings.csv | tail -n +2 | sort | ...',410,y+250,40,'start');
lines(['mac: cmd + shift + p, then:','Shell Command: Install \'code\' command in PATH'],750,1175,38,50,'middle',GREY);
lines(['windows: install VS Code on windows,','plus its WSL extension'],750,1310,38,50,'middle',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(400,gy,{s,pose:'wave',mood:'happy'});cLabel('an',470,1750);
cBubble('the dot means here. same dot as before.',900,1570,{to:[430,head],size:46,maxW:520});
signature();
