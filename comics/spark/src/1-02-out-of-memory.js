// size: 1500x2000
// out: comics/spark/images/1-02-out-of-memory.png
// kit: tools/comic-kit.js
// Reader gets: pandas loads the whole log into memory at once, and 20 GB of files does not fit in a laptop.
cCaption('linh asks: which city gets many views but few bookings? the answer is in the view log.',150,{size:60,maxW:1420});
frame(90,310,1320,330,'terminal');
highlight(125,558,336,60);
lines(['>>> import pandas as pd','>>> df = pd.read_parquet("events/")','MemoryError'],140,460,46,70);
rect(150,760,640,270);rect(110,1030,720,34);
rect(450,690,900,250,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});text('the log, unpacked',1090,835,52);
text('16 GB',300,870,46);text('of memory',300,930,46);
const gy=1890,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'unsure',look:1});person(1150,gy,{s,mood:'unsure',look:-1});
cBubble('is my question too hard?',400,1220,{to:[310,head],size:46,maxW:400});
cBubble('no. the log is too big to open all at once.',1060,1220,{to:[1140,head],size:46,maxW:500});
cLabel('linh',260,gy-220,{side:'left'});cLabel('an',1195,gy-220);
signature();
