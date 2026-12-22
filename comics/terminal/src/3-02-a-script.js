// size: 1500x2000
// out: comics/terminal/images/3-02-a-script.png
// kit: tools/comic-kit.js
// Reader gets: a script is a text file full of commands, and a new one is not allowed to run yet.
cCaption('bao wants the city count every morning. an saves the commands in a file.',150,{size:60,maxW:1400});
const y=frame(130,330,1240,380,'editor','daily_report.sh');
lines(['#!/usr/bin/env bash','cd ~/homestay/exports/2020','cut -d, -f4 bookings.csv | tail -n +2 | sort | uniq -c | sort -rn'],180,y+80,40,80,'start');
text('which program reads this file',1320,y+45,38,'end',GREY);
arrow([[800,y+55],[700,y+62],[610,y+68]],{strokeWidth:2.6});
const t=frame(130,760,1240,240,'terminal','scripts');
highlight(248,t+95,350,58);
text('$ ./daily_report.sh',180,t+65,40,'start');
text('zsh: permission denied: ./daily_report.sh',180,t+135,40,'start');
text('a script = a text file full of commands',750,1065,42,'middle',GREY);
const gy=1870,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
person(1150,gy,{s,pose:'rest',mood:'unsure',look:-1});
cBubble('sales needs this every morning.',430,1220,{to:[340,head],size:48,maxW:420});
cBubble('denied? it is my own file!',1060,1220,{to:[1140,head],size:48,maxW:420});
cLabel('bao',330+60*s,gy-380*s);
cLabel('an',1150-60*s,gy-380*s,{side:'left'});
signature();
