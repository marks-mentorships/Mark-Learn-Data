// size: 1500x2000
// out: comics/docker/images/4-03-healthcheck.png
// kit: tools/comic-kit.js
// Reader gets: a healthcheck asks the database again and again if it is ready, and service_healthy makes the loader wait for a yes.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('so an teaches docker to ask: are you ready?',140,{size:60,maxW:1400});
rect(60,220,1380,450,{strokeWidth:3});
text('under db:',90,275,38,'start',GREY);
text('healthcheck:',90,340,38,'start');
text('test: ["CMD", "pg_isready", "-h", "127.0.0.1", ...]',135,400,38,'start');
text('interval: 2s',135,460,38,'start');text('timeout: 3s',135,520,38,'start');text('retries: 15',135,580,38,'start');
arrow([[800,500],[790,460],[780,420]],{stroke:GREY,strokeWidth:2.4});
text('without it, the first yes can come too early',500,550,38,'start',GREY);
rect(60,700,1380,280,{strokeWidth:3});
text('under load:',90,750,38,'start',GREY);
text('depends_on:',90,815,38,'start');text('db:',135,875,38,'start');
highlight(170,898,475,54);
text('condition: service_healthy',180,937,38,'start');
[[60,'db','starting'],[580,'db','healthy'],[1100,'load','starts now']].forEach(([x,n,st])=>{box4(x+20,1040,320,170);text(n,x+180,1110,52);text(st,x+180,1170,42,'middle',GREY);});
heart4(850,1100,28);
arrow([[420,1125],[500,1120],[585,1125]]);arrow([[940,1125],[1020,1120],[1105,1125]]);
frame(60,1250,1020,210,'terminal');
text('$ docker compose logs load',100,1375,40,'start');text('load-1  | loaded 240 bookings',100,1433,40,'start');
const gy=1880,s=0.5,head=gy-790*s;
person(1300,gy,{s,mood:'happy',look:-1});
cBubble('nobody guesses. nobody sleeps ten seconds and hopes.',640,1690,{to:[1235,head+40],size:46,maxW:620});
text('an',1180,1760,44,'end');line(1190,1745,1250,1745,{strokeWidth:2.6});
signature();
