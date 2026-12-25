// size: 1500x2000
// out: comics/extract-vs-live/images/1-03-why-it-is-fast.png
// kit: tools/comic-kit.js
// Reader gets: an extract is fast because it is near the chart, in memory, and stored by column (columnar). A click does not reach the warehouse.
const cities=[['Hanoi',67],['Da Lat',47],['Hoi An',44],['Ho Chi Minh City',42],['Singapore',21],['Da Nang',20]];
cCaption('linh clicks on Hanoi.\nthe click stops at the copy.',140,{size:64,maxW:1100});
// the chart
frame(500,330,940,520,'editor','bookings by city');
cities.forEach(([c,n],i)=>{const y=425+i*68;text(c,880,y+38,42,'end');rect(905,y,n*6,46,{strokeWidth:3});text(String(n),925+n*6,y+38,42,'start');});
// linh clicks
const gy=930,s=0.78;
person(250,gy,{s,pose:'point',mood:'happy',look:1,to:[745,455]});cLabel('linh',315,gy-110);
// the extract, open: one strip per column, only one is read
arrow([[830,865],[826,925],[830,985]],{strokeWidth:5});
rect(60,1000,1380,560,{strokeWidth:3.6});
text('the extract, in the memory of the BI tool',750,1070,48);
highlight(664,1112,332,412);
[['id',100,215],['created_at',345,275],['city_name',650,360],['amount_vnd',1040,360]].forEach(([c,x,w],k)=>{
  rect(x,1100,w,435,{strokeWidth:3});line(x,1170,x+w,1170,{strokeWidth:2.4});text(c,x+w/2,1144,42,'middle',k===2?INK:GREY);
  if(k!==2)for(let i=0;i<5;i++)curve([[x+45,1212+i*64],[x+w*0.4,1200+i*64],[x+w*0.6,1222+i*64],[x+w-45,1210+i*64]],{stroke:GREY,strokeWidth:2.2});});
cities.forEach(([c,n],i)=>text(c,682,1222+i*57,40,'start'));
// the warehouse is not asked
line(750,1580,750,1625,{strokeWidth:3,stroke:GREY});line(725,1640,775,1690,{strokeWidth:5});line(775,1640,725,1690,{strokeWidth:5});
cyl(610,1720,280,200,{strokeWidth:3.4});text('warehouse',750,1860,44);
lines(['the extract is near','the chart. only one','column is read.'],60,1680,46,64);
lines(['Power BI stores it','by column, and each','name only once.'],960,1680,42,58,'start',GREY);
signature();
