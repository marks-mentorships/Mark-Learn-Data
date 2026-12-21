// size: 2000x1125
// out: decks/analytics-stack/images/40-three-waves.png
// Reader gets: BI came in three waves (IT cubes, desktop charts, a shared model on a cloud warehouse) and each wave fixed the pain of the one before.
text('a tale of three jobs: three waves of BI',1000,115,80);

// violet behind wave 3, drawn first
highlight(1390,290,560,135);

// timeline spine
const xs=[330,1000,1670];
line(80,250,1930,250,{strokeWidth:3});
xs.forEach(x=>ell(x,250,34,34,{fill:'#fff',fillStyle:'solid',strokeWidth:3}));
['1996','2006','2016'].forEach((y,i)=>text(y,xs[i],218,62));
['wave 1','wave 2','wave 3'].forEach((w,i)=>text(w,xs[i],345,56));
['data cubes by IT','desktop charts','shared model'].forEach((w,i)=>text(w,xs[i],405,44));

// wave 1: a cube
const cx1=xs[0];
rect(cx1-90,490,150,150,{strokeWidth:3});
line(cx1-90,490,cx1-45,450,{strokeWidth:3}); line(cx1+60,490,cx1+105,450,{strokeWidth:3}); line(cx1-45,450,cx1+105,450,{strokeWidth:3});
line(cx1+105,450,cx1+105,600,{strokeWidth:3}); line(cx1+60,640,cx1+105,600,{strokeWidth:3});
text('request waits ~3 weeks',cx1,740,42);
text('cube build ~4 hours',cx1,805,42,'middle',GREY);

// wave 2: a desktop chart
const cx2=xs[1];
rect(cx2-130,460,260,170,{strokeWidth:3});
line(cx2,630,cx2,670,{strokeWidth:3}); line(cx2-70,672,cx2+70,672,{strokeWidth:3});
[[-90,70],[-45,110],[0,60],[45,105],[90,85]].forEach(([dx,h])=>rect(cx2+dx-14,610-h,28,h,{strokeWidth:2.4}));
text('fast, but numbers',cx2,740,42);
text('disagree',cx2,805,42);

// wave 3: warehouse on many machines
const cx3=xs[2];
cyl(cx3-130,470,260,170);
text('cloud',cx3,570,40);text('warehouse',cx3,610,40);
text('columnar + many machines',cx3-10,740,40,'middle',GREY);
text('metrics defined once',cx3,805,42);

// the fix: wave 2's pain -> wave 3
arrow([[1130,835],[1290,890],[1425,810]],{stroke:BLUE,strokeWidth:3.2});

text('each wave fixes the last wave\'s pain',60,960,46,'start');
text('old waves still run in big companies',60,1025,40,'start',GREY);
signature();
