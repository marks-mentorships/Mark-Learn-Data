// size: 1500x2000
// out: comics/git-github/images/1-06-commit-message.png
// kit: tools/comic-kit.js
// Reader gets: a good commit message has a short subject that says what changed and a body that says why.
const pg=(x,y,w,h)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});

cCaption('three commits later, tuan reads an\u2019s messages. the best one says why.',140,{size:60,maxW:1200});
text('says nothing',300,420,46,'middle',GREY);
['update','fix','wip'].forEach((w,i)=>{const x=640+i*260;text(w,x,420,52);
  line(x-80,370,x+80,440,{strokeWidth:3});line(x+80,370,x-80,440,{strokeWidth:3});});
pg(150,500,1200,620);
text('subject: about 50 characters, starts like an order',210,590,40,'start',GREY);
highlight(195,627,740,68);
text('Skip cancelled orders in revenue',210,675,46,'start');
text('blank line',750,775,40,'middle',GREY);
line(210,762,620,762,{strokeWidth:1.6,stroke:GREY,strokeLineDash:[10,10]});line(880,762,1290,762,{strokeWidth:1.6,stroke:GREY,strokeLineDash:[10,10]});
text('The guest never pays for a cancelled order,',210,870,46,'start');
text('so it is not revenue.',210,935,46,'start');
line(210,975,1290,975,{strokeWidth:2});
text('body: why',210,1060,40,'start',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1260,gy,{s,mood:'happy',look:-1});
cBubble('in six months, this body will save you an hour.',460,1300,{to:[235,head],size:46,maxW:440});
cBubble('add, fix, remove. like giving an order.',1040,1300,{to:[1260,head],size:46,maxW:480});
cLabel('tuan',290,1720);cLabel('an',1200,1720,{side:'left'});
signature();
