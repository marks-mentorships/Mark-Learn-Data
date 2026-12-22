// size: 1500x2000
// out: comics/ai-agents/images/4-09-map-and-units.png
// kit: tools/comic-kit.js
// Reader gets: give the finished agent a map of the tables, and the one fact the columns don't say: amounts are in cents.
const tk=(x,y)=>{line(x-28,y-4,x-6,y+22,{strokeWidth:5});line(x-6,y+22,x+34,y-30,{strokeWidth:5});};
const xx=(x,y)=>{line(x-24,y-26,x+24,y+22,{strokeWidth:5});line(x+24,y-26,x-24,y+22,{strokeWidth:5});};

cCaption('the final build. an gives the agent a map of the tables, and one fact no column name tells.',120,{size:60});
rect(90,370,1320,660);text('system prompt',750,445,46,'middle',GREY);
highlight(130,930,800,68);
lines(['RAW_CUSTOMERS: ID NUMBER, FIRST_NAME TEXT,','    LAST_NAME TEXT','RAW_ORDERS: ID NUMBER, USER_ID NUMBER,','    ORDER_DATE DATE, STATUS TEXT','RAW_PAYMENTS: ID NUMBER, ORDER_ID NUMBER,','    PAYMENT_METHOD TEXT, AMOUNT NUMBER','Every amount column is in cents.'],150,540,42,73);
text('total credit card payments, in dollars?',750,1105,48);
text('without the fact: 87100',370,1200,44);xx(700,1185);
text('with the fact: 871',1085,1200,44);tk(1350,1185);
const gy=1890,s=0.52;
person(150,gy,{s,mood:'happy',look:1});person(1280,gy,{s,mood:'neutral',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('87,100 dollars? we are rich!',600,1420,{to:[220,1530],size:46,maxW:420});
cBubble('cents, linh. it is 871.',810,1750,{to:[1220,1610],size:46,maxW:340});
cLabel('linh',200,gy-170);cLabel('an',1322,gy-170);
signature();
