// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-07-side-by-side.png
// kit: tools/comic-kit.js
// Reader gets: in the medallion architecture the layers are bronze, silver and gold. In dbt they are the raw tables, staging and intermediate, and marts. dbt staging is roughly silver, not bronze.
// rack(x,y,w,hs): two posts and one board per height in hs, from top to bottom. Returns the top y of every board.
const rack=(x,y,w,hs)=>{const h=hs.reduce((a,b)=>a+b,0);
  [x,x+w-24].forEach(px=>rect(px,y-40,24,h+100,{strokeWidth:3}));let by=y;
  return hs.map(v=>{by+=v;rect(x-22,by,w+44,24,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});return by;});};
cCaption('two sets of names for one rack.\nin dbt, staging is not bronze.',130,{size:62,maxW:1150});
text('medallion',215,365,56);text('dbt',1265,365,56);
const [g,s,b]=rack(440,400,620,[290,350,350]);
const plate=(cx,cy,w,h,t,sz)=>{rect(cx-w/2,cy-h/2,w,h,{strokeWidth:3.2});text(t,cx,cy+sz*0.33,sz);};
plate(215,g-130,310,130,'gold',66);plate(215,s-160,310,130,'silver',66);plate(215,b-160,310,130,'bronze',66);
plate(1265,g-130,350,130,'marts',62);
highlight(1094,s-143,342,102);
plate(1265,s-223,350,110,'intermediate',50);plate(1265,s-92,350,110,'staging',58);
plate(1265,b-223,350,120,'raw tables',56);
text('staging',1265,b-72,52,'middle',GREY);line(1155,b-62,1375,b-116,{strokeWidth:5,stroke:BLUE});line(1155,b-116,1375,b-62,{strokeWidth:5,stroke:BLUE});
text('what linh asked for',750,g-160,42);text('23,950,000',750,g-55,76);
const row=(cx,by,h,c,m)=>{rect(cx-262,by-h,524,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});const y=by-h/2+16;text('7',cx-235,y,46,'start');text(c,cx-178,y,44,'start');text(m,cx+240,y,44,'end');};
text('clean, one row per ad',750,s-190,42);row(750,s,120,'Da Nang','4500000');
text('as it came',750,b-245,42);row(744,b-98,94,'Da Nagn','4,500,000');row(756,b,94,'Da Nagn','4,500,000');
text('roughly. staging is the start of silver. this map is ours.',830,1495,42,'middle',GREY);
const gy=1890,k=0.5;
person(190,gy,{s:k,look:1});cLabel('tuan',230,gy-95);
cBubble('some teams call the raw copy staging.\nso ask first.',820,1705,{to:[236,gy-340],size:50,maxW:560});
signature();
