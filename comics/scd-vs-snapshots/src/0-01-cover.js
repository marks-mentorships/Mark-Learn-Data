// size: 1500x2000
// out: comics/scd-vs-snapshots/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: one home and four ways to remember its price: type 1, type 2 and type 3 of a slowly changing dimension, and a copy a day.
text('SCD types',W/2,220,130);text('vs snapshots',W/2,365,130);
text('one home, four memories',W/2,465,56,'middle',GREY);
// the house with its price sign
line(560,740,820,540,{strokeWidth:4});line(820,540,1080,740,{strokeWidth:4});
rect(610,735,420,275);rect(640,870,90,138);ell(715,942,10,10);
highlight(752,776,256,84);rect(750,772,260,92,{strokeWidth:3});text('900,000',880,836,56);
rect(800,895,150,80,{strokeWidth:2.6});line(875,895,875,975,{strokeWidth:2.2});
person(400,1010,{s:0.55,mood:'happy',look:1});cLabel('an',355,890,{side:'left'});
const cell=(x,y,w,h,s,c)=>{rect(x,y,w,h,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});text(s,x+w/2,y+h/2+17,50,'middle',c||INK);};
text('type 1',390,1170,56);cell(260,1205,260,100,'900,000');
text('type 3',1110,1170,56);cell(850,1205,260,100,'900,000');cell(1110,1205,260,100,'700,000');
text('type 2',390,1460,56);['600,000','700,000','900,000'].forEach((v,i)=>cell(260,1495+i*100,260,100,v));
text('a copy a day',1110,1460,56);
for(let i=15;i>=0;i--)rect(960+i*9,1605-i*4,260,100,{strokeWidth:2.2,roughness:0.6,fill:'#fff',fillStyle:'solid'});
text('900,000',1090,1672,50);
signature();
