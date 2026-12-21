// size: 1500x2000
// out: comics/analytics-stack/images/3-06-kimball-star.png
// kit: tools/comic-kit.js
// Reader gets: kimball's method is four choices in order (process, grain, dimensions, facts), and they produce a star schema: a fact table of numbers with dimension tables around it.
cCaption('an borrows kimball\u2019s recipe:\nfour choices, made in order.',150,{size:64});
text('kimball\u2019s own example: a shop till',750,335,40,'middle',GREY);
highlight(60,438,1080,78);
[['1','business process','retail sales at the till'],['2','grain','one row per line item'],
 ['3','dimensions','date, product, store, promotion'],['4','facts','quantity, sales amount,']].forEach(([n,a,b],i)=>{
  const y=410+i*90;ell(105,y-14,62,62,{strokeWidth:2.6});text(n,105,y,40);
  text(a,160,y,44,'start');arrow([[560,y-14],[590,y-18],[620,y-14]],{strokeWidth:2.6});text(b,640,y,44,'start');});
text('cost, gross profit',640,732,44,'start');
// the star those choices produce
const fx=480,fy=800;rect(fx,fy,540,580,{strokeWidth:3.2});text('retail_sales',750,fy+56,46);line(fx,fy+80,fx+540,fy+80,{strokeWidth:2.4});
['date_key','product_key','store_key','promotion_key','pos_transaction_number'].forEach((f,i)=>text(f,fx+26,fy+126+i*46,38,'start'));
line(fx+10,fy+350,fx+530,fy+350,{strokeWidth:1.8,stroke:GREY});
['sales_quantity','sales_dollar_amount','cost_dollar_amount','gross_profit_dollar_amount'].forEach((f,i)=>text(f,fx+26,fy+396+i*46,38,'start'));
const dim=(n,fs,x,y)=>{rect(x,y,380,210,{strokeWidth:3});text(n,x+190,y+50,44);line(x,y+70,x+380,y+70,{strokeWidth:2.2});
  fs.forEach((f,i)=>text(f,x+24,y+112+i*42,38,'start'));};
dim('product',['product_key','description','department'],40,820);
dim('promotion',['promotion_key','promo_name','media_type'],40,1150);
dim('date',['date_key','full_date','month'],1080,820);
dim('store',['store_key','store_name','city'],1080,1150);
line(420,925,480,925);line(420,1255,480,1255);line(1080,925,1020,925);line(1080,1255,1020,1255);
text('facts: numbers, grow fast',750,1432,42);
text('dimensions: descriptions, stay small',750,1488,40,'middle',GREY);
const gy=1870,s=0.6,head=gy-790*s;
person(1290,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('grain matters most. everything after it depends on it.',760,1730,{to:[1285,head-6],size:44,maxW:440});
cLabel('an',1340,1700);
signature();
