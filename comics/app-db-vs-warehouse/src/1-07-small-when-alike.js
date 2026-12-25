// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-07-small-when-alike.png
// kit: tools/comic-kit.js
// Reader gets: values in one column look alike, so they compress well. A dictionary keeps each city name once and a short code per row: 82 MB becomes 4.7 MB.
cCaption('a strip also packs small, because its values look alike.',150,{maxW:1100});
const strip=(x,w,h,name,vals,size)=>{rect(x,370,w,h,{strokeWidth:3.4});text(name,x+w/2,425,42,'middle',GREY);line(x,450,x+w,450,{strokeWidth:2.4});
  vals.forEach((v,i)=>text(v,x+w/2,515+i*74,size));text('...',x+w/2,515+vals.length*74-20,46,'middle',GREY);};
strip(60,440,740,'city_name',['Hanoi','Hanoi','Hanoi','Ho Chi Minh City','Hoi An','Hanoi','Hanoi','Hanoi'],48);
arrow([[525,740],[565,725],[610,740]],{strokeWidth:4});
rect(635,470,470,510,{strokeWidth:3.4});text('each name once',870,535,46);line(635,565,1105,565,{strokeWidth:2.4});
['Hanoi','Da Nang','Hoi An','Ho Chi Minh City','Da Lat','Singapore'].forEach((v,i)=>{text(String(i+1),690,628+i*63,48);text(v,735,628+i*63,46,'start');});
text('+',1172,760,90);
strip(1240,200,740,'city',['1','1','1','4','3','1','1','1'],54);
text('what if every booking also had its city name?',W/2,310,40,'middle',GREY);
// squares: the areas are to scale, 82 : 4.7
const a=560,b=Math.round(a*Math.sqrt(4.7/82));
text('ten million city names:',60,1235,54,'start');
rect(60,1270,a,a,{strokeWidth:3.6});text('82 MB',340,1540,96);text('as plain text',340,1620,50);
arrow([[660,1550],[755,1525],[850,1550]],{strokeWidth:4});
highlight(920,1550-b/2-10,b+20,b+20);rect(930,1550-b/2,b,b,{strokeWidth:3.6});
text('4.7 MB',1090,1580,96,'start');text('as a list plus numbers',1140,1700,50);
text('measured on one laptop, 10 million made-up bookings',60,1940,38,'start',GREY);
signature();
