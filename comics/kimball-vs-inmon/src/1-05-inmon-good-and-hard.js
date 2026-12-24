// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-05-inmon-good-and-hard.png
// kit: tools/comic-kit.js
// Reader gets: every mart agrees because all of them share one source, the single version of the truth, but the first mart usually waits until the teams agree on the middle.
cCaption('good: the marts agree.\nhard: linh usually has to wait.',150,{size:64});
[[60,'marketing mart, by platform'],[830,'sales mart, by city']].forEach(([x,n],i)=>{rect(x,350,610,210,{strokeWidth:3.2});text(n,x+305,415,40,'middle',GREY);text('993,750,000 VND',x+305,508,60);});
[440,470].forEach(y=>line(715,y,785,y,{stroke:BLUE,strokeWidth:6}));
text('later: two marts, one number, from the same middle',W/2,630,44,'middle',GREY);
rect(60,740,800,500,{strokeWidth:3.2});
text('today: the teams still have to agree',460,808,40);line(90,840,830,840,{strokeWidth:2.4});
[['what is one guest?',1],['what is one home?',1],['what is one booking?',0]].forEach(([t,ok],i)=>{const y=950+i*110;
  rect(110,y-42,52,52,{strokeWidth:3});if(ok){line(120,y-20,134,y,{strokeWidth:5});line(134,y,176,y-56,{strokeWidth:5});}text(t,210,y,50,'start');});
arrow([[880,1020],[940,1010],[1010,1020]],{strokeWidth:3.6});
rect(1030,900,400,240,{strokeWidth:3,stroke:GREY,strokeLineDash:[18,14]});text('the first mart',1230,1000,50,'middle',GREY);text('not yet',1230,1075,50,'middle',GREY);
const gy=1870,s=0.6,head=gy-790*s;
person(250,gy,{s,mood:'neutral',look:1});person(1270,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('when do i get\nmy number?',860,1410,{to:[1215,head+40],size:46,maxW:500});
cBubble('when we agree. then it\nstays right for everyone.',730,1720,{to:[305,head+110],size:44,maxW:800});
cLabel('tuan',250-70*s,gy-250*s,{side:'left'});cLabel('linh',1270+80*s,gy-250*s);
signature();
