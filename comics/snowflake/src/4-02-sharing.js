// size: 1500x2000
// out: comics/snowflake/images/4-02-sharing.png
// kit: tools/comic-kit.js
// Reader gets: a share lets another snowflake account query your live data without a copy, and a secure view controls which columns it sees.
cCaption("bao's delivery partner needs the orders. bao is about to email a file.",150,{size:60,maxW:1250});
rect(60,340,480,560);
text('our account',300,400,48);
text('secure view',300,480,38,'middle',GREY);
text('ORDERS_PUBLIC',300,530,44);
['ID','ORDER_DATE','STATUS'].forEach((c,i)=>{rect(110,565+i*68,330,68,{strokeWidth:2});text(c,275,612+i*68,40);});
text('USER_ID',275,850,40,'middle',GREY); line(185,838,365,836,{strokeWidth:4});
// the window
rect(620,480,250,300,{strokeWidth:4}); line(745,480,745,780,{strokeWidth:2}); line(620,630,870,630,{strokeWidth:2});
text('ORDERS_SHARE',745,455,38);
rect(950,340,500,560);
text("partner's account",1200,400,48);
rect(1060,640,280,150);
text('its own small',1200,705,38); text('warehouse',1200,752,38);
arrow([[1060,650],[900,590],[760,575],[640,590],[450,600]],{stroke:BLUE,strokeWidth:3.6});
highlight(200,940,210,62);
text('no copy',305,986,46);
text('they pay for their own queries',750,1065,42);
text('same region only',1205,986,46);
text('read along in the course',W/2,1120,38,'middle',GREY);
const gy=1880,s=0.46,head=gy-790*s;
person(380,gy,{s,pose:'rest',mood:'happy',look:1});
person(1110,gy,{s,pose:'think',mood:'neutral',look:-1});
cLabel('bao',335,gy-200,{side:'left'}); cLabel('an',1155,gy-200);
cBubble("i'll just email them the csv.",390,1280,{to:[382,head],size:44,maxW:380});
cBubble("a file is old tomorrow. a share always shows today's rows.",1060,1280,{to:[1105,head],size:44,maxW:540});
signature();
