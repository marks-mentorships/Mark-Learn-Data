// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-05-scale-out.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: to scale out is to add machines. Each one works on its own slice at the same time, and one of them adds up the parts.
cCaption('one desk is not enough? cut the rows into slices, one per desk.',130,{size:64,maxW:1250});
text('SELECT sum(amount_vnd) FROM bookings;',W/2,335,46);
rect(60,390,1380,150,{strokeWidth:3.2});
[405,750,1095].forEach(x=>line(x,370,x,560,{strokeWidth:3.4,strokeLineDash:[16,12],roughness:0.8}));
const sums=['336,100,000','316,400,000','306,500,000','347,100,000'];
sums.forEach((v,i)=>{const cx=232+i*345;text('id '+(i*100+1),cx,452,46);text('to '+(i*100+100),cx,510,46);
  arrow([[cx,570],[cx+3,610],[cx,655]],{strokeWidth:3.2});
  snvPaper(cx-85,858,100,32,2);snvPaper(cx-82,824,100,32,-3);snvCore(cx+45,875,0.95);snvDesk(cx-150,875,300,190,{drawers:2});
  text(v,cx,1130,48);
  arrow([[cx,1155],[cx+(970-cx)*0.45,1240],[970+(i-1.5)*95,1375]],{strokeWidth:3});});
snvCore(970,1590,1.15);snvDesk(720,1590,500,190,{drawers:2});
text('scale out',1155,1400,58,'start');text('more machines',1155,1460,42,'start');
text('+',820,1560,96);
highlight(760,1802,420,84);text('1,306,100,000',970,1868,62);
person(125,1840,{s:0.56,mood:'happy',look:1});
cBubble('each desk sends only one number.',470,1560,{to:[178,1465],size:46,maxW:330});
cLabel('an',178,1760);
text('our 400 bookings, to keep it small',60,1930,38,'start',GREY);
signature();
