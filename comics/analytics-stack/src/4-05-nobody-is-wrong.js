// size: 1500x2000
// out: comics/analytics-stack/images/4-05-nobody-is-wrong.png
// kit: tools/comic-kit.js
// Reader gets: both numbers are right; sales also counts pending orders (0.15M), so 1.20M + 0.15M = 1.35M.
cCaption('an opens both queries. they count different orders, same month.',170,{size:64});
// the two queries
rect(70,330,640,390);rect(790,330,640,390);
text('marketing',390,395,48);text('sales',1110,395,48);
[['sum(amount)',470],['where status = \u2019paid\u2019',530]].forEach(([q,y])=>text(q,100,y,44,'start'));
[['sum(amount)',470],['where status in',530],['(\u2019paid\u2019, \u2019pending\u2019)',590]].forEach(([q,y])=>text(q,820,y,44,'start'));
text('= 1.20M',100,680,56,'start');text('= 1.35M',820,680,56,'start');
// the difference
text('pending = 0.15M',750,830,60);
ell(750,812,560,120,{stroke:BLUE,strokeWidth:3.4});
text('1.20 + 0.15 = 1.35',750,930,48,'middle',GREY);
const gy=1880,s=0.6,head=gy-790*s;
person(260,gy,{s,pose:'think',mood:'unsure',look:1});
person(750,gy,{s,pose:'rest',mood:'happy'});
person(1240,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('nobody is wrong. you just defined revenue differently.',750,1140,{to:[755,head],size:46,maxW:480});
cLabel('hoa',320,gy-190);cLabel('an',810,gy-190);cLabel('bao',1180,gy-190,{side:'left'});
signature();
