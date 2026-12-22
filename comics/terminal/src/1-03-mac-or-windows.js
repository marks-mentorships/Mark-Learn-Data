// size: 1500x2000
// out: comics/terminal/images/1-03-mac-or-windows.png
// kit: tools/comic-kit.js
// Reader gets: a Mac already has a terminal with zsh, and Windows gets a real Linux terminal with bash by installing WSL.
cCaption('an has a mac. hoa has windows. both end up with almost the same shell.',150,{size:62,maxW:1300});
text('mac',370,400,76);text('windows',1130,400,76);
line(750,350,750,1220,{stroke:GREY,strokeWidth:2});
['cmd + space','type Terminal','press enter'].forEach((t,i)=>text((i+1)+'.  '+t,90,510+i*90,46,'start'));
highlight(850,556,310,60);
['open PowerShell as administrator','wsl --install','restart, then open Ubuntu'].forEach((t,i)=>text(t,i===1?860:850,510+i*90,i===1?46:40,'start'));
['1.','2.','3.'].forEach((n,i)=>text(n,790,510+i*90,40,'start'));
let ty=frame(30,800,690,330,'terminal');
text('an@MacBook ~ % echo $SHELL',60,ty+100,40,'start');text('/bin/zsh',60,ty+180,40,'start');
ty=frame(765,800,725,330,'terminal');
text('hoa@DESKTOP-4F2K:~$ echo $SHELL',783,ty+100,38,'start');text('/bin/bash',783,ty+180,38,'start');
text('WSL = a real Linux inside windows',1125,1185,40,'middle',GREY);
const gy=1895,s=0.5,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});person(1130,gy,{s,mood:'happy',look:-1});
text('an',330,gy+75,48);text('hoa',1130,gy+75,48);
cBubble('mine says zsh.',420,1300,{to:[335,head],size:48,maxW:420});
cBubble('mine says bash. close cousins, tuan says.',1060,1315,{to:[1130,head],size:44,maxW:560});
signature();
