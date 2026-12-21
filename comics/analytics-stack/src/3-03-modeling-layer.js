// size: 1500x2000
// out: comics/analytics-stack/images/3-03-modeling-layer.png
// kit: tools/comic-kit.js
// Reader gets: a modeling layer sits between people and raw tables and defines each business word once, in code, so every dashboard shows the same number.
cCaption('an\u2019s fix: one shared layer\nthat defines each word once.',150,{size:64});
// two dashboards, same answer
[80,990].forEach(x=>{frame(x,330,430,250,'browser');
  rect(x+30,470,50,90,{strokeWidth:2.6});rect(x+95,500,50,60,{strokeWidth:2.6});rect(x+160,440,50,120,{strokeWidth:2.6});
  text('revenue',x+330,455,40);text('840',x+330,535,58);});
text('business words',750,365,38,'middle',GREY);
['commission','revenue','total guests','active users'].forEach((w,i)=>text(w,750,420+i*50,42));
[[295,600,300,684],[750,600,750,684],[1205,600,1200,684]].forEach(([a,b,c,d])=>arrow([[a,b],[a+6,(b+d)/2],[c,d]],{strokeWidth:2.6}));
// the layer
highlight(95,700,1310,370);
rect(80,690,1340,390,{strokeWidth:3.4});
['commission = 0.05 * amount','revenue = sum(amount)','total guests = adults + children + babies','active users = booked in 30 days']
  .forEach((d,i)=>text(d,130,765+i*65,46,'start'));
text('defined once, in code, under version control',750,1042,40,'middle',GREY);
// raw warehouse tables underneath
[['closed_deals',110],['bookings',560],['listings',1010]].forEach(([n,x])=>{
  arrow([[x+190,1086],[x+184,1120],[x+190,1154]],{strokeWidth:2.6});
  rect(x,1160,380,120,{strokeWidth:3});line(x,1220,x+380,1220,{strokeWidth:2.4});
  line(x+127,1220,x+127,1280,{strokeWidth:1.6,stroke:GREY});line(x+253,1220,x+253,1280,{strokeWidth:1.6,stroke:GREY});
  text(n,x+190,1205,44);});
text('raw tables in the warehouse',750,1330,38,'middle',GREY);
const gy=1860,s=0.6,head=gy-790*s;
person(240,gy,{s,pose:'rest',mood:'happy',look:1});
person(1260,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('every dashboard reads through this layer.',620,1720,{to:[245,head-6],size:44,maxW:380});
cBubble('so both say 840!',930,1480,{to:[1255,head-6],size:46,maxW:420});
cLabel('an',190,1700,{side:'left'});cLabel('linh',1310,1700);
signature();
