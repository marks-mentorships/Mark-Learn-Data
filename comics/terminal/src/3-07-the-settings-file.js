// size: 1500x2000
// out: comics/terminal/images/3-07-the-settings-file.png
// kit: tools/comic-kit.js
// Reader gets: the shell reads one settings file every time a window opens, and you back it up before you touch it.
cCaption('when a window opens, the shell reads one hidden file first.',150,{size:62,maxW:1200});
frame(90,330,320,230,'terminal','');text('open a window',250,620,40);
arrow([[430,445],[475,440],[525,445]]);
rect(590,310,280,270,{strokeWidth:3});text('~/.zshrc',730,375,44);[420,460,500,540].forEach(y=>line(630,y,830,y,{stroke:GREY,strokeWidth:2}));
text('the shell runs every line',730,640,40);
arrow([[945,445],[990,440],[1040,445]]);
frame(1090,330,320,230,'terminal','');text('$',1130,480,52,'start');rect(1180,440,22,46,{fill:INK,fillStyle:'solid'});
text('the prompt appears',1250,620,40);
const t=frame(130,670,1240,390,'terminal','~');
highlight(172,t+92,555,62);
text('1  back up',180,t+55,40,'start',GREY);
text('$ cp ~/.zshrc ~/.zshrc.bak',180,t+137,44,'start');
text('2  add a line',180,t+207,40,'start',GREY);
text("$ echo '# hello from an' >> ~/.zshrc",180,t+282,44,'start');
ell(709,t+269,56,58,{stroke:BLUE,strokeWidth:4,roughness:0.6});
rect(110,1085,700,135,{strokeWidth:2.6});
text('mac, zsh: ~/.zshrc',460,1143,42);text('windows WSL, bash: ~/.bashrc',460,1198,42);
text('no file yet on a mac?',1110,1140,40,'middle',GREY);text('touch ~/.zshrc',1110,1198,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(240,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1260,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('backup first. one arrow here would erase the whole file.',495,1350,{to:[250,head],size:44,maxW:680});
cBubble('two arrows. i remember.',1190,1350,{to:[1255,head],size:44,maxW:300});
cLabel('tuan',240+60*s,gy-380*s);
cLabel('an',1260-60*s,gy-380*s,{side:'left'});
signature();
