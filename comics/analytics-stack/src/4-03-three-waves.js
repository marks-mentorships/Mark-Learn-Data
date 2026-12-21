// size: 1500x2000
// out: comics/analytics-stack/images/4-03-three-waves.png
// kit: tools/comic-kit.js
// Reader gets: serving data went through three waves (IT cubes, desktop charts, a shared model on a cloud warehouse), each fixing the last one's pain.
cCaption('a tale of three jobs: how serving data changed in three waves of BI',170,{size:62});
// vertical timeline
line(150,380,150,1440,{strokeWidth:3});
[400,770,1140].forEach(y=>ell(150,y,30,30,{fill:'#fff',fillStyle:'solid',strokeWidth:3}));
// wave 1: data cubes
text('1996',210,420,60,'start');
text('wave 1: data cubes by IT',210,495,50,'start');
text('request waits ~3 weeks',210,570,46,'start');
text('cube build ~4 hours',210,635,44,'start',GREY);
rect(1090,450,190,190);line(1090,450,1140,400);line(1280,450,1330,400);line(1140,400,1330,400);
line(1330,400,1330,590);line(1280,640,1330,590);
// wave 2: desktop charts
text('2006',210,790,60,'start');
text('wave 2: desktop charts',210,865,50,'start');
text('fast, but numbers disagree',210,940,46,'start');
rect(1050,790,300,200);line(1200,990,1200,1030,{strokeWidth:3});line(1130,1030,1270,1030,{strokeWidth:3});
[60,120,80,140,100].forEach((h,i)=>rect(1080+i*52,970-h,32,h,{strokeWidth:2.4}));
// wave 3: shared model
highlight(190,1190,540,70);
text('2016',210,1160,60,'start');
text('wave 3: shared model',210,1240,50,'start');
text('columnar + many machines',210,1310,44,'start',GREY);
text('metrics defined once',210,1375,46,'start');
cyl(1060,1150,290,240);
text('cloud',1205,1280,44);text('warehouse',1205,1330,44);
// wave 2's pain, fixed by wave 3
arrow([[840,925],[940,1130],[720,1360]],{stroke:BLUE,strokeWidth:3.4});
// an reflects
const gy=1900,s=0.55;
person(250,gy,{s,pose:'think',mood:'neutral'});
cLabel('an',320,gy-150);
cBubble('each wave fixes the last wave\u2019s pain. old waves still run in big companies.',900,1680,{to:[310,1530],size:44,maxW:640});
signature();
