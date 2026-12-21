// size: 2000x1125
// out: decks/analytics-stack/images/28-star-schema.png
// Reader gets: a star schema is one fact table of numbers in the middle, with small dimension tables of descriptions around it.
text('facts, dimensions and the star schema',1000,115,80);
const box=(x,y,w,name,cols,step=50)=>{const h=70+cols.length*step+40;rect(x,y,w,h);text(name,x+w/2,y+55,46);line(x+10,y+78,x+w-10,y+78,{strokeWidth:2.4});
  cols.forEach((c,i)=>text(c,x+25,y+128+i*step,38,'start'));return h;};
// fact table: violet swipe first
highlight(640,240,720,660);
const fk=['date_key','product_key','store_key','promotion_key','pos_transaction_number'];
const fm=['sales_quantity','sales_dollar_amount','cost_dollar_amount','gross_profit_dollar_amount'];
rect(660,260,680,620);
text('retail_sales',1000,315,50);
line(670,338,1330,338,{strokeWidth:2.4});
fk.forEach((c,i)=>text(c,690,392+i*50,38,'start'));
line(670,632,1330,632,{strokeWidth:2,stroke:GREY});
fm.forEach((c,i)=>text(c,690,682+i*50,38,'start'));
// dimensions
box(60,260,460,'product',['product_key','description','brand','category','department']);
box(1480,180,460,'date',['date_key','full_date','month'],46);
box(1480,450,460,'store',['store_key','store_name','city'],46);
box(1480,720,460,'promotion',['promotion_key','promo_name','media_type'],46);
// links fact <-> dims
curve([[520,420],[590,440],[660,432]],{strokeWidth:2.6});
curve([[1340,380],[1410,300],[1480,300]],{strokeWidth:2.6});
curve([[1340,480],[1410,540],[1480,570]],{strokeWidth:2.6});
curve([[1340,530],[1410,680],[1480,840]],{strokeWidth:2.6});
// small labels
text('facts',1000,960,46);
text('numbers, grow fast',1000,1012,40,'middle',GREY);
text('dimensions',290,675,46);
text('descriptions, stay small',290,728,40,'middle',GREY);
arrow([[1210,985],[1260,945],[1250,900]],{strokeWidth:2.8,stroke:BLUE});
// kimball's 4 steps
text("kimball's 4 steps",60,820,42,'start',GREY);
lines(['1 pick the process','2 pick the grain','3 pick the dimensions','4 pick the facts'],60,880,40,52);
signature();
