// size: 1500x2000
// out: comics/terminal/images/3-10-a-command-of-my-own.png
// kit: tools/comic-kit.js
// Reader gets: adding a folder to PATH in the settings file makes your own command work, and source makes an open window read the file again.
cCaption('an adds the tools folder to PATH, for good.',140,{size:60,maxW:1400});
rect(250,200,1000,390,{strokeWidth:3});text('~/.zshrc',750,260,46);line(250,285,1250,285,{strokeWidth:2.4});
lines(['# hello from an',"alias ll='ls -la'",'export CITY=Hanoi'],300,340,40,56,'start');
text('export PATH="$HOME/tools:$PATH"',300,508,40,'start');
line(580,525,796,525,{strokeWidth:2.6});line(802,525,930,525,{strokeWidth:2.6});
text('look here first',520,570,38,'middle',GREY);
line(875,532,890,615,{stroke:GREY,strokeWidth:2});
text('then everywhere you looked before.',918,650,38,'middle',GREY);text('never forget this part',918,695,38,'middle',GREY);
const t=frame(200,715,1100,490,'terminal','~');
highlight(283,t+186,245,56);
lines(['$ source ~/.zshrc','$ which daily-report','/Users/an/tools/daily-report','$ daily-report','5 Hanoi','3 Saigon','2 Hue'],250,t+56,42,58,'start');
text('read the file again,',1260,t+55,38,'end',GREY);text('in this window',1260,t+100,38,'end',GREY);
arrow([[935,t+55],[800,t+45],[650,t+50]],{strokeWidth:2.6});
const gy=1900,s=0.48,head=gy-790*s;
person(220,gy,{s,pose:'rest',mood:'happy',look:1});
person(1280,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('you just typed one word?',390,1330,{to:[240,head],size:44,maxW:400});
cBubble('one word, from any folder.',1100,1330,{to:[1260,head],size:44,maxW:400});
cLabel('bao',220+60*s,gy-380*s);
cLabel('an',1280-60*s,gy-380*s,{side:'left'});
signature();
