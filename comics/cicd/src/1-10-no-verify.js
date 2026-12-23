// size: 1500x2000
// out: comics/cicd/images/1-10-no-verify.png
// kit: tools/comic-kit.js
// Reader gets: anybody can skip a hook, so hooks are fast help for you, and the same checks must also run somewhere nobody can skip them.
cCaption('then an finds the back door.',140,{size:66});
const t=frame(60,230,1380,190,'terminal','stays');
highlight(362,t+34,232,60);
text('$ git commit --no-verify -m "Add export"',100,t+78,44,'start');
line(60,890,1440,890,{strokeWidth:3.4});
text('pre-commit',420,520,46);
line(240,550,240,890,{strokeWidth:6});line(600,550,600,890,{strokeWidth:6});[610,680,750,820].forEach(y=>line(240,y,600,y,{strokeWidth:4}));
rect(820,600,230,290,{strokeWidth:5});
line(1050,600,1180,545,{strokeWidth:3.4});line(1180,545,1180,915,{strokeWidth:3.4});line(1180,915,1050,890,{strokeWidth:3.4});ell(1155,740,20,20,{strokeWidth:3});
rect(690,665,450,160,{fill:'#fff',fillStyle:'solid',strokeWidth:4});
text('seeds_big.csv',915,733,50);text('(701 KB)',915,795,48);
[695,745,795].forEach(y=>line(625,y,672,y,{strokeWidth:2.4}));
rect(60,960,660,170,{strokeWidth:3});['hooks: fast help,','on your laptop'].forEach((l,i)=>text(l,390,1030+i*62,44));
rect(780,960,660,170,{strokeWidth:3,strokeLineDash:[18,14],disableMultiStroke:true});['the same checks,','on a shared machine'].forEach((l,i)=>text(l,1110,1030+i*62,44));
const gy=1900,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});
person(1330,gy,{s,mood:'neutral',look:-1});
cBubble('one flag, and no hook runs at all?',420,1280,{to:[185,head],size:46,maxW:440});
cBubble('and a new clone has none until somebody installs them.',1010,1300,{to:[1315,head],size:44,maxW:500});
cLabel('an',170+70*s,gy-250*s);
cLabel('tuan',1330-70*s,gy-250*s,{side:'left'});
signature();
