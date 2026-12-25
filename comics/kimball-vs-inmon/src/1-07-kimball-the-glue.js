// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-07-kimball-the-glue.png
// kit: tools/comic-kit.js
// Reader gets: conformed dimensions, one shared listing table and one shared date table for every star, make the stars agree; Kimball calls the whole plan the bus architecture.
cCaption('the stars agree because they share the same tables.',140,{size:62,maxW:1100});
const fx=[270,750,1230],dot=(x,y)=>ell(x,y,20,20,{fill:INK,fillStyle:'solid',strokeWidth:1});
fx.forEach((x,i)=>{line(x-70,470,x-70,590,{strokeWidth:3.4});line(x+70,470,x+70,800,{strokeWidth:3.4});
  rect(x-190,340,380,130,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
  text(['fct_bookings','fct_payments','fct_reviews'][i],x,420,46);});
rect(60,590,1380,140,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});
highlight(645,622,765,76);
text('dim_listing',90,677,48,'start');text('2, Lake View Studio, Hanoi, Vietnam',1385,676,44,'end');
rect(60,800,1380,140,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});
text('dim_date',90,887,48,'start');text('2020-01-04, saturday, january',1385,886,44,'end');
fx.forEach(x=>{dot(x-70,590);dot(x+70,800);});
text('Kimball calls these shared tables conformed dimensions.',W/2,1010,40,'middle',GREY);
line(60,1070,1440,1070,{strokeWidth:2,stroke:GREY,roughness:0.5});
text('what if each star keeps its own list of homes?',W/2,1140,46);
[[390,'1,500,000','copied in january'],[1110,'1,400,000','copied in june']].forEach(([x,p,c])=>{
  curve([[x-270,1370],[x-225,1240],[x-90,1195],[x+90,1195],[x+225,1240],[x+270,1370]],{strokeWidth:3.4});
  text('Lake View Studio',x,1262,40);text(p+' a night',x,1318,44);text(c,x,1362,38,'middle',GREY);});
[0,1].forEach(j=>{for(let k=0;k<12;k++){const x0=90+j*20+k*110;curve([[x0,1395+j*26],[x0+27,1385+j*26],[x0+55,1395+j*26],[x0+82,1405+j*26],[x0+105,1395+j*26]],{strokeWidth:2.2,stroke:GREY,roughness:0.6});}});
const gy=1850,s=0.47,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});
person(1300,gy,{s,mood:'happy',look:-1});
cBubble('one home, two prices.\nwhich one is right?',660,1560,{to:[215,head+50],size:44,maxW:800});
cBubble('each was right once.\nshare one list instead.',800,1815,{to:[1250,head+60],size:44,maxW:800});
text('hoa, marketing',200,1912,44);cLabel('an',1300+75*s,gy-200*s);
signature();
