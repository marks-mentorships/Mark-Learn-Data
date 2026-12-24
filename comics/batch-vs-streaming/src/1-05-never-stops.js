// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-05-never-stops.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: a batch that fails at 6:00 can usually run again at 7:00. A stream that fails at 3:00 is needed at 3:00, so somebody has to be on call day and night.
cCaption('open day and night sounds good.\nbut what if something breaks?',150,{size:64,maxW:1300});
rect(60,350,1380,620,{strokeWidth:3});
text('batch',110,430,60,'start');
bvBucket(270,640,250,170,{handle:90,water:true});
bvClock(560,600,78,6);text('6:00',560,750,48);bvCross(560,820,1.2);text('it breaks',560,905,44);
arrow([[665,600],[730,585],[795,600]],{strokeWidth:3.4});
bvClock(895,600,78,7);text('7:00',895,750,48);bvTick(890,820,1.2);text('run it again',895,905,44);
{const gy=935,s=0.38;person(1200,gy,{s,look:-1,mood:'happy'});cBubble('one hour late.',1195,450,{to:[1200,gy-790*s-4],size:42,maxW:400});cLabel('tuan',1200+40,gy-90,{size:42});}
rect(60,1020,1380,760,{strokeWidth:3});
text('stream',110,1100,60,'start');
// night: a moon and stars
add(rc.path('M 1330 1075 a 52 52 0 1 0 50 72 a 42 42 0 0 1 -50 -72 z',O({strokeWidth:3,roughness:0.8})));
[[1130,1090],[1220,1170],[1090,1190]].forEach(([x,y])=>{line(x-10,y,x+10,y,{strokeWidth:2.4});line(x,y-10,x,y+10,{strokeWidth:2.4});});
const sp=bvTap(200,1270,1.1,{pipe:90});
bvCross(sp[0],sp[1]+70,1.2);text('no drops',sp[0],sp[1]+170,44);
bvClock(620,1410,74,3);text('3:00',620,1540,48);
// the phone that rings
rect(830,1430,92,160,{strokeWidth:4});ell(876,1565,16,16,{strokeWidth:2.4});
[[800,1460,770,1440],[798,1510,760,1510],[952,1460,982,1440],[954,1510,992,1510]].forEach(a=>line(...a,{strokeWidth:3}));
text('ring!',876,1655,46);
{const gy=1730,s=0.6;person(1180,gy,{s,look:-1,mood:'unsure'});cBubble('this one cannot\nwait until seven.',740,1185,{to:[1135,gy-790*s+36],size:44,maxW:500});cLabel('tuan',1180+48,gy-130,{size:40});}
highlight(95,1628,580,76);
text('somebody is always on call',120,1680,42,'start');
lines(['many streams start again by themselves.','on call: still ready to fix it, day and night.'],70,1850,40,54,'start',GREY);
signature();
