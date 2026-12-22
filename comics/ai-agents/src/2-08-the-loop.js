// size: 1500x2000
// out: comics/ai-agents/images/2-08-the-loop.png
// kit: tools/comic-kit.js
// Reader gets: the agent is that round trip repeated: each turn is one call, until Claude stops asking for tools.
cCaption('one round trip is not enough for a harder question. so an puts it in a loop.',130,{size:60});
rect(250,280,1000,100); text('Which payment method has the highest total?',750,344,42);
const turn=(y,h,n)=>{rect(160,y,1290,h,{strokeWidth:2.6});text(n,190,y+60,44,'start',GREY);};
turn(420,130,'turn 1'); text('describe_table RAW_PAYMENTS',370,500,40,'start'); text('tool_use',1420,500,38,'end',GREY);
turn(570,400,'turn 2'); text('run_sql SUM(AMOUNT) ... GROUP BY PAYMENT_METHOD',370,630,38,'start'); text('tool_use',1420,690,38,'end',GREY);
highlight(480,698,560,56);
rect(490,705,540,250,{strokeWidth:2.4});
[['credit_card','87100'],['bank_transfer','41100'],['gift_card','20500'],['coupon','18500']].forEach(([k,v],i)=>{
  text(k,520,745+i*60,40,'start');text(v,1000,745+i*60,40,'end');});
turn(990,120,'turn 3'); text('credit_card, with 87100',370,1065,42,'start'); text('end_turn',1420,1065,38,'end',GREY);
arrow([[150,480],[60,600],[60,700],[145,780]],{stroke:BLUE,strokeWidth:3.6});
arrow([[145,830],[60,930],[60,1030],[145,1050]],{stroke:BLUE,strokeWidth:3.6});
cWrap('the api keeps no memory: each call sends the whole conversation again.',1300,40).forEach((l,i)=>text(l,750,1160+i*50,40,'middle',GREY));
const gy=1890,s=0.48,head=gy-790*s;
person(170,gy,{s,pose:'think',mood:'unsure',look:1});
person(1320,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('linh',215,gy-150);cLabel('an',1275,gy-150,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('who told it to look at the columns first?',450,1365,{to:[190,head],size:44,maxW:520});
cBubble('nobody. it chose the path.',1090,1365,{to:[1300,head],size:44,maxW:420});
signature();
