// size: 1500x2000
// out: comics/ai-agents/images/4-10-the-join-case.png
// kit: tools/comic-kit.js
// Reader gets: a good test set needs a join: counting rows after a join counts payments, not orders (39 vs 37).
const tk=(x,y)=>{line(x-28,y-4,x-6,y+22,{strokeWidth:5});line(x-6,y+22,x+34,y-30,{strokeWidth:5});};
const xx=(x,y)=>{line(x-24,y-26,x+24,y+22,{strokeWidth:5});line(x+24,y-26,x-24,y+22,{strokeWidth:5});};

cCaption('the hardest case: how many completed orders were paid by credit card?',130,{size:60});
text('orders',260,350,46);rect(60,380,400,540);text('ID',130,450,40,'middle',GREY);text('STATUS',320,450,40,'middle',GREY);line(60,480,460,480);
[['49',610],['51',810]].forEach(([id,y])=>{text(id,130,y,46);text('completed',320,y,44);});
text('card payments',1115,350,46);rect(790,380,650,540);
text('ID',870,450,40,'middle',GREY);text('ORDER_ID',1085,450,40,'middle',GREY);text('AMOUNT',1315,450,40,'middle',GREY);line(790,480,1440,480);
[['54','49','600'],['55','49','900'],['57','51','2900'],['58','51','100']].forEach((r,i)=>{const y=560+i*100;[870,1085,1315].forEach((x,j)=>text(r[j],x,y,46));});
line(465,595,788,545,{stroke:BLUE,strokeWidth:4});line(465,595,788,645,{stroke:BLUE,strokeWidth:4});
line(465,795,788,745);line(465,795,788,845);
rect(90,990,620,290);text('COUNT(*)',400,1060,46);text('39',400,1180,110);text('counts payments',400,1250,40,'middle',GREY);xx(620,1140);
highlight(1000,1085,190,120);
rect(790,990,620,290);text('COUNT(DISTINCT O.ID)',1100,1060,46);text('37',1095,1180,110);text('counts orders',1100,1250,40,'middle',GREY);tk(1320,1140);
text('67 completed orders, 55 card payments. only a join gives 37.',750,1345,38,'middle',GREY);
const gy=1890,s=0.52;
person(150,gy,{s,pose:'think',mood:'unsure',look:1});person(1280,gy,{s,mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('39 or 37?',520,1500,{to:[220,1540],size:48,maxW:300});
cBubble('37. two orders paid with\ntwo card payments each.',770,1750,{to:[1220,1610],size:46,maxW:600});
cLabel('bao',200,gy-170);cLabel('an',1322,gy-170);
signature();
