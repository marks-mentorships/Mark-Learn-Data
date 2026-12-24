// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-06-the-key-decides.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: the shard key picks the machine. With the guest as the key, "show me guest 5" asks one machine, and "show me home 8" has to ask all four. Choose the key by the question you ask most, and check that it spreads the rows.
cCaption('split by guest, or by home?\nlook at what the app asks most.',150,{size:64,maxW:1300});
highlight(248,302,260,66);
text('shard key',266,350,48,'start');text('the value that picks the machine',535,350,44,'start');
const Y=i=>420+i*245;
[7,11,11,7].forEach((n,i)=>{const b=rvBook(550,Y(i),400,205,{title:'machine '+i,size:46});
  text('home 8: '+n+' bookings',758,b+(i===1?106:80),38);if(i===1)text('guest 5: 6 bookings',758,b+52,38);});
// left: one arrow
rect(50,690,370,110,{strokeWidth:3});text('show me guest 5',235,758,40);
arrow([[430,745],[475,745],[522,756]],{strokeWidth:4.5,stroke:BLUE});
text('one machine',235,865,48);text('6 bookings',235,925,44);
// right: four arrows
rect(1080,820,370,110,{strokeWidth:3});text('show me home 8',1265,888,40);
[0,1,2,3].forEach(i=>{const y=Y(i)+105,s=845+i*20;arrow([[1070,s],[1030,s+(y-s)*0.4],[978,y]],{strokeWidth:3});});
text('all four machines',1265,995,44);lines(['7 + 11 + 11 + 7','= 36 bookings'],1265,1055,44,56,'middle');
const gy=1890,s=0.62,head=gy-790*s;
person(190,gy,{s,look:1,mood:'happy'});cLabel('an',245,gy-70);
cBubble('our guests look at\ntheir own bookings\nall day. so the guest\nis the key.',590,1605,{to:[232,head+24],size:42,maxW:700});
lines(['with the home as the key,','it turns around: home 8','needs one machine, and','guest 5 needs all four.'],945,1490,40,56);
lines(['split by booking state? no:','310 of 400 are on one','machine (all checked_out).'],945,1750,38,50,'start',GREY);
signature();
