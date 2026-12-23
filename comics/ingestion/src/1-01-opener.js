// size: 1500x2000
// out: comics/ingestion/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about getting data out of three kinds of sources and into the warehouse for the first time.
cChapter('chapter 1','get the first copy','the morning the numbers were missing');
cyl(130,1040,320,480); text('warehouse',290,1330,52);
// cobweb in the top right corner of the cylinder
const cx=455,cy=1075;
[[cx-150,cy-5],[cx-120,cy+75],[cx-55,cy+130],[cx+10,cy+150]].forEach(([x,y])=>line(cx,cy,x,y,{strokeWidth:1.6,stroke:GREY,roughness:0.6}));
[0.45,0.75,1].forEach(k=>curve([[cx-150*k,cy-5*k],[cx-105*k,cy+55*k],[cx-48*k,cy+105*k],[cx+10*k,cy+150*k]],{strokeWidth:1.4,stroke:GREY,roughness:0.6}));
text('raw_bookings',990,1110,48);
rect(540,1140,900,300);
line(540,1220,1440,1220,{strokeWidth:2.6});
const tx=[540,660,870,1125,1440];
tx.slice(1,4).forEach(x=>line(x,1140,x,1440,{strokeWidth:2}));
['id','user_id','listing_id','created_at'].forEach((h,i)=>text(h,(tx[i]+tx[i+1])/2,1194,40));
text('0 rows',990,1510,48,'middle',GREY);
signature();
