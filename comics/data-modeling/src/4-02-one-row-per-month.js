// size: 1500x2000
// out: comics/data-modeling/images/4-02-one-row-per-month.png
// kit: tools/comic-kit.js
// Reader gets: a periodic snapshot has one row per listing and month, also when nothing happened, so an empty month shows as 0.
cCaption('linh asks how full the homes were in march. the empty ones are missing.',130,{size:60,maxW:1200});
// left: counting the nights only
text('counting the',60,400,38,'start',GREY);text('nights only',60,448,38,'start',GREY);
text('March',60,530,44,'start');
rect(50,560,370,80);text('listing 8',70,613,40,'start');text('17',400,613,40,'end');
[['12?',670],['23?',770]].forEach(([n,y])=>{rect(50,y,370,80,{stroke:GREY,strokeLineDash:[14,12],roughness:0.8});text(n,70,y+53,40,'start',GREY);
  line(330,y+18,375,y+62);line(375,y+18,330,y+62);});
// right: the full grid
text('fct_listing_month',970,400,52);text('one row per listing and month',970,452,38,'middle',GREY);
highlight(1232,492,190,372);
rect(490,490,950,380);line(490,580,1440,580,{strokeWidth:2.4});
const xs=[510,850,1100,1360];
['listing','January','February','March'].forEach((h,i)=>text(h,xs[i],550,40,i?'end':'start',GREY));
[['8','18','6','17'],['12','2','5','0'],['23','0','0','0']].forEach((r,j)=>r.forEach((v,i)=>text(v,xs[i],650+j*90,44,i?'end':'start')));
text('cells: nights_booked',1440,925,38,'end',GREY);
text('1  make every pair: CROSS JOIN months and listings',90,1030,42,'start');
text('2  LEFT JOIN the nights, coalesce(..., 0)',90,1100,42,'start');
text('fct_bookings has one row per event. this has one row per month.',750,1170,38,'middle',GREY);
const gy=1880,s=0.52,head=gy-790*s;
person(200,gy,{s,mood:'unsure',look:1});
person(1290,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('are the empty homes gone?',430,1320,{to:[215,head-6],size:46,maxW:380});
cBubble('no nights, so no rows. now every home has a row, even with 0.',820,1570,{to:[1240,head+40],size:44,maxW:540});
cLabel('linh',200+75*s,gy-200*s);cLabel('an',1290-75*s,gy-200*s,{side:'left'});
signature();
