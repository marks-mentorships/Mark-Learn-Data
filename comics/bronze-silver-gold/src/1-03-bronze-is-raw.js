// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-03-bronze-is-raw.png
// kit: tools/comic-kit.js
// Reader gets: bronze, or raw, keeps the data as it came, with the file name and the load time. Never edit it, so you can always build the rest again.
// rack(x,y,w,hs): two posts and one board per height in hs, from top to bottom. Returns the top y of every board.
const rack=(x,y,w,hs)=>{const h=hs.reduce((a,b)=>a+b,0);
  [x,x+w-24].forEach(px=>rect(px,y-40,24,h+100,{strokeWidth:3}));let by=y;
  return hs.map(v=>{by+=v;rect(x-22,by,w+44,24,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});return by;});};
cCaption('the bottom shelf is bronze:\nevery row as it came, never edited.',130,{size:62,maxW:1250});
const [g,s,b]=rack(70,350,1360,[410,240,740]);
const D={strokeWidth:2.6,stroke:GREY,strokeLineDash:[16,14],roughness:0.8};
rect(270,g-160,280,140,D);text('gold',410,g-73,52,'middle',GREY);
rect(270,s-160,280,140,D);text('silver',410,s-73,52,'middle',GREY);
arrow([[215,b-650],[170,s-20],[190,s-80],[258,s-90]],{strokeWidth:4});arrow([[190,s-130],[160,g-10],[185,g-80],[258,g-90]],{strokeWidth:4});
text('empty? build them again from below.',600,s-73,42,'start');
// bronze table
const x=130,y=b-545,rh=74;
text('raw_ads',x,y-24,50,'start');
highlight(x+585,y+8,640,rh*7-18);
rect(x,y,1240,rh*7,{strokeWidth:3});line(x,y+rh,x+1240,y+rh,{strokeWidth:2.6});
[['ad_no',18],['city',165],['cost',355],['file',610],['loaded_at',980]].forEach(([h,dx])=>text(h,x+dx,y+50,40,'start',GREY));
[1,2].forEach(k=>[['5','Hanoi','6,000,000'],['6','Hoi An','3,000,000'],['7','Da Nagn','4,500,000']].forEach((r,i)=>{const yy=y+rh*(1+i+(k-1)*3)+50;
  text(r[0],x+18,yy,42,'start');text(r[1],x+165,yy,42,'start');text(r[2],x+355,yy,42,'start');
  text(k===1?'march_ads.csv':'march_ads_2.csv',x+610,yy,40,'start');text(k===1?'04-01 09:02':'04-01 09:07',x+980,yy,40,'start');}));
text('added by the load',x+1240,y-24,42,'end');
person(1270,g,{s:0.5,look:-1,mood:'happy'});cLabel('an',1235,g-100,{side:'left'});
cBubble('my cleaning was wrong? raw is still here.',840,g-250,{to:[1222,g-345],size:44,maxW:390});
signature();
