// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-04-staging.png
// kit: tools/comic-kit.js
// Reader gets: a staging model belongs to one source table. It gives new names and the right types, and as a rule it has no joins.
// rack(x,y,w,hs): two posts and one board per height in hs, from top to bottom. Returns the top y of every board.
const rack=(x,y,w,hs)=>{const h=hs.reduce((a,b)=>a+b,0);
  [x,x+w-24].forEach(px=>rect(px,y-40,24,h+100,{strokeWidth:3}));let by=y;
  return hs.map(v=>{by+=v;rect(x-22,by,w+44,24,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});return by;});};
// tb(x,y,w,cols,types,rows): cols = [name, dx, anchor]; a grey line under the names gives the type
const tb=(x,y,w,cols,types,rows)=>{const h=140+rows.length*72;rect(x,y,w,h,{strokeWidth:3,fill:'none'});line(x,y+126,x+w,y+126,{strokeWidth:2.4});
  cols.forEach(([n,dx,a],i)=>{text(n,x+dx,y+52,44,a);text(types[i],x+dx,y+104,38,a,GREY);rows.forEach((r,j)=>text(r[i],x+dx,y+186+j*72,46,a));});};
cCaption('the middle shelf starts with staging: one small model per source table.',130,{size:62,maxW:1250});
const [s,b]=rack(50,330,1400,[420,590]);
const L=100,R=890,LW=690,RW=505;
text('stg_ads',L,s-332,50,'start');text('stg_bookings',R,s-332,50,'start');
highlight(L+8,s-288,LW-16,62);
tb(L,s-294,LW,[['ad_id',25,'start'],['city_name',200,'start'],['cost_vnd',660,'end']],['number','text','number'],[['7','Da Nagn','4500000'],['7','Da Nagn','4500000']]);
tb(R,s-294,RW,[['booking_id',25,'start'],['check_in',480,'end']],['number','date'],[['118','2020-03-05']]);
tb(L,b-294,LW,[['ad_no',25,'start'],['city',200,'start'],['cost',660,'end']],['text','text','text'],[['7','Da Nagn','4,500,000'],['7','Da Nagn','4,500,000']]);
tb(R,b-294,RW,[['id',25,'start'],['check_in',480,'end']],['text','text'],[['118','2020-03-05']]);
text('raw_ads',L,b-332,50,'start');text('raw_bookings',R,b-332,50,'start');
arrow([[400,b-330],[392,b-430],[400,s+36]],{strokeWidth:4});arrow([[1300,b-330],[1308,b-430],[1300,s+36]],{strokeWidth:4});
text('new names,',110,s+115,46,'start');text('right types',110,s+172,46,'start');
line(840,330,840,s-6,{strokeWidth:3.4,strokeLineDash:[18,14],roughness:0.6});line(840,s+32,840,s+90,{strokeWidth:3.4,strokeLineDash:[18,14],roughness:0.6});
line(840,s+190,840,b-6,{strokeWidth:3.4,strokeLineDash:[18,14],roughness:0.6});text('no joins here',840,s+155,46);
text('a model: one saved query, built into a table or a view',750,1448,42,'middle',GREY);
const gy=1890,k=0.53;
person(1130,gy,{s:k,look:-1,mood:'unsure'});cLabel('tuan',1090,gy-100,{side:'left'});
cBubble('the typo is still here. and ad 7 still comes twice.',530,1660,{to:[1082,gy-365],size:50,maxW:560});
signature();
