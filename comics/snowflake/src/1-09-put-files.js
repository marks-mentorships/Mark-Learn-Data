// size: 1500x2000
// out: comics/snowflake/images/1-09-put-files.png
// kit: tools/comic-kit.js
// Reader gets: files go to a stage first: PUT uploads them from the laptop and compresses them, and they are not a table yet.
cCaption('an starts with an old export of the guests\u2019 gift shop: three small files',150,{size:62,maxW:1200});
[[320,130],[490,280],[810,130]].forEach(([y,h])=>rect(40,y,620,h,{strokeWidth:2.6}));
text('raw_customers.csv',350,402,44);
text('raw_orders.csv',350,550,44);line(70,575,630,575,{strokeWidth:1.6,stroke:GREY});
lines(['id,user_id,order_date,status','1,1,2018-01-01,returned','2,3,2018-01-02,completed'],80,630,38,56);
text('raw_payments.csv',350,892,44);
highlight(1005,478,380,66);
rect(930,450,530,440,{strokeWidth:4});line(930,570,1460,570);
text('@RAW.LANDING',1195,528,48);
['raw_customers.csv.gz','raw_orders.csv.gz','raw_payments.csv.gz'].forEach((n,i)=>{rect(960,605+i*92,470,70,{strokeWidth:2});text(n,1195,652+i*92,38);});
arrow([[685,650],[795,615],[910,650]],{stroke:BLUE,strokeWidth:4});text('PUT',795,580,48);
frame(90,990,1320,200,'editor');
text('PUT file://data/raw_orders.csv @RAW.LANDING;',140,1135,42,'start');
const gy=1870,s=0.46,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cLabel('an',285,gy-190,{side:'left'});
cBubble('small files, so my mistakes are cheap. the bookings come later.',780,1335,{to:[345,head],size:48,maxW:800});
signature();
