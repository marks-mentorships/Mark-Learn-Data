// size: 1500x2000
// out: comics/capstone/images/3-07-nothing-sold.png
// kit: tools/comic-kit.js
// Reader gets: if one step fails, the steps after it must not run, or missing data looks like a day without sales.
cCaption('8 january. the API is down. somebody\nruns all three steps and does not look.',130,{size:58,maxW:1200});
const bx3=(y,i,dash)=>{const x=300+i*400;rect(x,y,300,90,dash?{strokeLineDash:[14,12],stroke:GREY}:{});
  text(['ingest','load','transform'][i],x+(dash?150:124),y+60,44,'middle',dash?GREY:INK);};
const tick=(x,y)=>curve([[x,y],[x+14,y+18],[x+44,y-26]],{strokeWidth:5,roughness:0.8});
const cross=(x,y)=>{line(x,y-22,x+40,y+18,{strokeWidth:6});line(x+40,y-22,x,y+18,{strokeWidth:6});};
text('by hand',60,370,46,'start');
[0,1,2].forEach(i=>bx3(410,i));cross(540,500-45);tick(935,455);tick(1352,455);
arrow([[610,455],[690,455]]);arrow([[1010,455],[1090,455]]);
highlight(830,658,170,58);
text('2020-01-07',480,630,44,'start');text('3,809.38',980,630,44,'end');line(470,650,1010,650,{stroke:GREY,strokeWidth:2});
text('2020-01-08',480,700,44,'start');text('0.00',980,700,44,'end');
text('the real 8 january: 2,839.12 from 13 paid bookings',750,790,40,'middle',GREY);
text('with a runner',60,910,46,'start');
bx3(950,0);cross(540,995);[1,2].forEach(i=>bx3(950,i,true));
line(640,925,640,1065,{strokeWidth:12});
text('not started',1050,1110,46,'middle',GREY);
const gy=1880,s=0.45,head=gy-790*s;
person(270,gy,{s,mood:'unsure',look:1});person(1100,gy,{s,mood:'unsure',look:-1});
text('hoa',270,gy+75,46);text('an',1100,gy+75,46);
cBubble('we sold nothing on the 8th?',370,1270,{to:[272,head],size:46,maxW:400});
cBubble('we did. the bookings never arrived. next time, stop.',1060,1300,{to:[1098,head],size:42,maxW:460});
signature();
