// size: 1500x2000
// out: comics/dbt/images/1-02-wrong-order.png
// kit: tools/comic-kit.js
// Reader gets: SQL scripts that depend on each other give wrong numbers when someone runs them in the wrong order.
cCaption('every morning an runs four sql scripts by hand. today, in the wrong order.',140,{size:60,maxW:1250});
highlight(205,500,520,110);
[['1','clean_users.sql'],['2','revenue.sql'],['3','clean_bookings.sql'],['4','clean_payments.sql']].forEach(([n,f],i)=>{const y=350+i*160;
  rect(220,y,490,110,{strokeWidth:3});ell(275,y+55,66,66,{strokeWidth:2.6});text(n,275,y+69,42);text(f,325,y+69,40,'start');});
lines(['reads bookings and','payments that were','not cleaned yet'],760,540,40,52,'start',GREY);
arrow([[215,565],[70,640],[80,940],[260,975]],{stroke:BLUE,strokeWidth:3.6});
text('should run last',290,1000,40,'start',GREY);
frame(820,760,540,250,'browser','revenue');
text('yesterday\u2019s number',1090,945,48);
const gy=1890,s=0.48,head=gy-790*s;
person(250,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1250,gy,{s,pose:'think',mood:'unsure',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('this is the same number as yesterday. are you sure?',390,1220,{to:[260,head],size:46,maxW:430});
cBubble('revenue ran too early. the order lives only in my head.',1090,1240,{to:[1240,head],size:46,maxW:430});
cLabel('linh',250-70*s,gy-380*s,{side:'left'});
cLabel('an',1250+70*s,gy-380*s);
signature();
