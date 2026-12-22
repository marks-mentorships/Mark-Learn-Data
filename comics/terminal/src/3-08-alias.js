// size: 1500x2000
// out: comics/terminal/images/3-08-alias.png
// kit: tools/comic-kit.js
// Reader gets: an alias is a short nickname for a longer command, and it stays only if you save it in the settings file.
cCaption('an types ls -la forty times a day. so an gives it a nickname.',150,{size:62,maxW:1200});
rect(350,320,800,290,{strokeWidth:3});text('~/.zshrc',750,385,46);line(350,410,1150,410,{strokeWidth:2.4});
highlight(392,510,255,62);
text('# hello from an',400,480,44,'start');text("alias ll='ls -la'",400,555,44,'start');
arrow([[750,630],[765,690],[750,760]]);text('open a new window',800,710,42,'start');
const t=frame(250,785,1000,470,'terminal','~');
lines(['$ alias ll',"ll='ls -la'",'$ ll'],300,t+70,44,70,'start');
[0,1,2].forEach(i=>curve([[300,t+275+i*42],[380,t+265+i*42],[470,t+280+i*42],[570,t+268+i*42],[680,t+278+i*42],[800+i*40,t+270+i*42]],{stroke:GREY,strokeWidth:2.4}));
text('you type ll. the shell runs ls -la.',750,1325,46);
text('no spaces around =',750,1390,40,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(420,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('two letters instead of six keys.',980,1590,{to:[480,head+50],size:48,maxW:520});
cLabel('an',420-60*s,gy-380*s,{side:'left'});
signature();
