// size: 2000x1125
// out: decks/analytics-stack/images/20-grain.png
// Reader gets: grain is what one row means, and only the most detailed grain (line items) can answer a product-per-day question.
text('grain: one row means what?',1000,115,80);
const tbl=(x,y,cw,head,rows,rh=70)=>{const w=cw.reduce((a,b)=>a+b,0);rect(x,y,w,rh*(rows.length+1));line(x+8,y+rh,x+w-8,y+rh,{strokeWidth:2.4});
  let cx=x;cw.forEach((c,j)=>{if(j)line(cx,y+8,cx,y+rh*(rows.length+1)-8,{strokeWidth:1.6,stroke:GREY});
    text(head[j],cx+18,y+rh-20,38,'start',GREY);rows.forEach((r,i)=>text(r[j],cx+18,y+rh*(i+2)-20,40,'start'));cx+=c;});return w;};
// 1: order grain
text('order grain',60,225,50,'start');
tbl(60,255,[200,270,150],['order_id','order_date','total'],[['1001','2020-01-04','30']]);
text('which product sold?',800,320,44,'start');
text("can't tell",800,372,40,'start',GREY);
arrow([[790,318],[750,312],[690,320]],{strokeWidth:2.6});
// 2: line-item grain, violet under it
highlight(40,590,920,350);
text('line-item grain',60,555,50,'start');
tbl(60,620,[200,290,220,170],['order_id','product','quantity','amount'],[['1001','toothpaste','1','5'],['1001','apples','2','10'],['1001','milk','3','15']]);
text('5 + 10 + 15 = 30',940,990,44,'end');
line(560,940,940,940,{strokeWidth:2.2});
// question
text('best-selling product',1480,700,46);
text('per day?',1480,758,46);
text('only line items can answer',1480,830,40,'middle',GREY);
arrow([[1260,730],[1120,760],[970,775]],{stroke:BLUE,strokeWidth:3});
text('rule: pick the most detailed grain',60,1070,46,'start');
signature();
