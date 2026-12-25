// size: 1500x2000
// out: comics/timestamps/images/1-04-seconds-or-milliseconds.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: some systems count seconds, others milliseconds. read 1578108600000 as seconds and booking 44 lands in the year 51978. read 1578108600 as milliseconds and it is 1970.
cCaption('but what if one file counts milliseconds,\nthousandths of a second?',140,{size:64,maxW:1400});
const x0=60,x1=560,x2=1000,x3=1440,yh=350,y1=520,y2=850,y3=1180;
highlight(x1+20,y2+55,400,140);
rect(x0,yh,x3-x0,y3-yh,{strokeWidth:3.4});
[y1,y2].forEach(y=>line(x0,y,x3,y,{strokeWidth:y===y1?3:2}));[x1,x2].forEach(x=>line(x,yh,x,y3,{strokeWidth:2}));
text('the number',x0+30,yh+105,48,'start',GREY);
[[x1,'seconds'],[x2,'milliseconds']].forEach(([x,n])=>{text('read as',x+220,yh+68,46,'middle',GREY);text(n,x+220,yh+128,52);});
[[y1,'1578108600','10 digits'],[y2,'1578108600000','13 digits']].forEach(([y,n,d])=>{text(n,x0+30,y+155,58,'start');text(d,x0+30,y+225,44,'start',GREY);});
const cell=(x,y,yr,d,ok)=>{text(yr,x+220,y+165,104);text(d,x+220,y+235,44);ok?tsTick(x+385,y+280):tsCross(x+385,y+283);};
cell(x1,y1,'2020','4 january',1);cell(x2,y1,'1970','19 january',0);cell(x1,y2,'51978','9 april',0);cell(x2,y2,'2020','4 january',1);
const gy=1850,s=0.72,head=gy-790*s;
person(260,gy,{s,look:1,mood:'unsure',pose:'think'});cLabel('an',320,gy-150,{size:48});
cBubble('the year 51978? now i\ncount the digits first.',850,1455,{to:[330,head+80],size:54,maxW:760});
text('for dates around today: 10 digits are',560,1725,42,'start',GREY);text('seconds, 13 digits are milliseconds.',560,1780,42,'start',GREY);
signature();
