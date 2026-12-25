// size: 1500x2000
// out: comics/extract-vs-live/images/1-09-some-of-each.png
// kit: tools/comic-kit.js
// Reader gets: some tools read old days from the extract and today live, in one chart. Power BI calls this a hybrid table.
// clock face at x,y with radius r that shows h:m
const clockAt=(x,y,r,h,m=0)=>{ell(x,y,2*r,2*r,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  const hand=(t,l,w)=>line(x,y,x+Math.sin(t)*l,y-Math.cos(t)*l,{strokeWidth:w,roughness:0.7});
  hand((h%12+m/60)/12*2*Math.PI,r*0.5,5);hand(m/60*2*Math.PI,r*0.78,3.6);};
cCaption('some tools do both in one chart:\nold days from the copy, today live.',130,{size:62});
frame(120,310,1260,370,'browser');
highlight(1000,405,315,150);
[['241',330],['+',560],['2',730],['=',905],['243',1155]].forEach(([t,x])=>text(t,x,535,150));
text('until yesterday',330,625,48);text('today',730,625,48);text('all bookings',1155,625,48);
// old days: the wire stops at the copy
arrow([[330,695],[326,770],[330,840]],{strokeWidth:5});
rect(110,850,480,220,{strokeWidth:3.6});clockAt(230,960,72,6);text('extract',330,945,52,'start');text('6:00',330,1015,52,'start');
// today: the wire goes on to the warehouse
arrow([[730,695],[745,800],[900,860],[1010,930],[1020,1010]],{strokeWidth:5});
cyl(780,940,480,340,{strokeWidth:3.6});clockAt(885,1145,58,9);text('warehouse',965,1140,50,'start');text('9:00',965,1205,50,'start');
lines(['Power BI: a hybrid table,','only in Premium'],110,1140,42,56,'start',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(190,gy,{s,mood:'happy',look:1});person(1310,gy,{s,mood:'neutral',look:-1});
cBubble('now we see the same number.',570,1378,{to:[212,head+4],size:48,maxW:380});
cBubble('but if an old booking changes, the copy waits for its refresh.',745,1700,{to:[1262,head+60],size:46,maxW:560});
cLabel('linh',235,gy-90);cLabel('tuan',1265,gy-90,{side:'left'});
signature();
