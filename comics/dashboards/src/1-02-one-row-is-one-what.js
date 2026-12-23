// size: 1500x2000
// out: comics/dashboards/images/1-02-one-row-is-one-what.png
// kit: tools/comic-kit.js
// Reader gets: the grain of a table is what one row stands for, and you must know it before you count or add.
// tb: sketched table, one text() per cell; cols = [name, width, 'end' for numbers]
const tb=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al],i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const tx=al==='end'?cx+cw-18:cx+18,an=al==='end'?'end':'start';text(n,tx,y+rh*0.7,sz,an,GREY);
    rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,an));cx+=cw;});return y+h;};
cCaption('before counting anything, an asks each table: one row is one what?',150,{size:62,maxW:1300});
text('fct_bookings',80,355,46,'start');
tb(80,375,[['booking_id',240,'end'],['created_at',260],['status',150],['amount',150,'end']],[['1','2025-01-01','paid','600'],['2','2025-01-01','paid','180'],['3','2025-01-01','paid','1150']],38,58);
text('one row = one booking',80,665,44,'start');
lines(['fct_ = events you','count and add'],940,470,38,52,'start',GREY);
text('fct_visits',80,745,46,'start');
tb(80,765,[['visit_date',260],['channel',200],['visits',160,'end']],[['2025-01-01','direct','141'],['2025-01-01','partner','59'],['2025-01-01','search','401'],['2025-01-01','social','366']],38,58);
highlight(294,1072,510,54);
text('one row = one channel on one day',80,1110,44,'start');
text('dim_listings',80,1195,46,'start');
rect(80,1215,1060,66,{strokeWidth:3});[340,650,780].forEach(x=>line(x,1215,x,1281,{strokeWidth:2}));
[['listing_id',210],['listing_name',495],['city',715],['price_per_night',960]].forEach(([n,x])=>text(n,x,1260,38,'middle',GREY));
text('one row = one homestay',80,1345,44,'start');
text('dim_ = things you filter and group by',660,1345,38,'start',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'neutral',look:1});
person(1360,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('so counting rows in fct_visits does not count visits.',830,1550,{to:[1345,head],size:44,maxW:520});
cBubble('right. add up the visits column.',560,1830,{to:[160,head],size:44,maxW:480});
text('tuan',140,1950,44);
cLabel('an',1325,1770,{side:'left'});
signature();
