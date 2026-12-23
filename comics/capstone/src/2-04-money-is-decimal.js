// size: 1500x2000
// out: comics/capstone/images/2-04-money-is-decimal.png
// kit: tools/comic-kit.js
// Reader gets: a staging model gives each column a real type, and money must be decimal, because a double drifts by tiny amounts.
cCaption('staging gives every column a real type. money needs a careful one.',150,{size:62});
text('booking 44',W/2,400,42,'middle',GREY);
rect(160,440,440,230); text('amount',380,505,44); text('"244.26"',380,585,56); text('text',380,645,40,'middle',GREY);
arrow([[630,555],[750,545],[870,555]],{strokeWidth:3.6});
rect(900,440,440,230); text('amount',1120,505,44); text('244.26',1120,585,56); text('decimal(12, 2)',1120,645,40,'middle',GREY);
text('the paid amounts of the quarter, added up',W/2,810,46);
rect(60,850,1380,270); line(60,985,1440,985,{strokeWidth:2});
highlight(1112,885,288,66);
text('cast(amount as double)',100,935,42,'start'); text('1200000.',1115,935,44,'end'); text('0000000324',1115,935,44,'start');
text('cast(amount as decimal(12, 2))',100,1070,42,'start'); text('00',1115,1070,44,'start'); text('1200000.',1115,1070,44,'end');
const gy=1825,s=0.55,head=gy-790*s;
person(180,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1320,gy,{s,pose:'rest',mood:'unsure',look:-1});
text('tuan',180,gy+65,48); text('an',1320,gy+65,48);
cBubble('where do the extra digits come from?',920,1275,{to:[1315,head-5],size:46,maxW:520});
cBubble('a double cannot store most cents exactly. decimal can.',660,1620,{to:[210,head-5],size:46,maxW:580});
signature();
