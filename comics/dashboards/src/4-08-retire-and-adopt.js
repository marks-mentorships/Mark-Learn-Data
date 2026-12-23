// size: 1500x2000
// out: comics/dashboards/images/4-08-retire-and-adopt.png
// kit: tools/comic-kit.js
// Reader gets: retire dashboards that nobody opens, and find one named owner for the ones people use.
cCaption('ten dashboards. some have no readers, some have no owner.',150,{size:62,maxW:1200});
highlight(45,917,1030,62);
rect(40,300,1040,760);line(40,370,1080,370,{strokeWidth:2.4});[450,650,790].forEach(x=>line(x,300,x,1060,{strokeWidth:1.4,stroke:GREY}));
text('title',65,350,38,'start',GREY);text('owner',475,350,38,'start',GREY);text('views',765,350,38,'end',GREY);text('action',815,350,38,'start',GREY);
[['Bookings by hour','NULL','0','retire'],['City ranking','hoa','85','keep'],['Weekly bookings','bao','12','keep'],['Marketing channels','NULL','3','find owner'],['Nights per stay','an','240','keep'],['Host payouts','NULL','85','find owner'],['Guest growth','hoa','12','keep'],['Weekend demand','bao','3','keep'],['Cancellations','NULL','240','find owner'],['Partner report','an','0','retire']].forEach((r,j)=>{const y=420+j*68;
  text(r[0],65,y,38,'start');text(r[1],475,y,38,'start');text(r[2],765,y,38,'end');text(r[3],815,y,38,'start');if(r[3]==='retire')line(55,y-12,1060,y-12,{strokeWidth:3,roughness:0.8});});
text('the rule',1120,480,42,'start',GREY);
['0 views? retire','no owner?','find owner','else keep'].forEach((t,i)=>text(t,[1120,1120,1160,1120][i],[580,700,755,870][i],42,'start'));
const gy=1890,s=0.65,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1});
person(1320,gy,{s,mood:'happy',look:-1});
cBubble('240 views, and nobody owns it?',600,1250,{to:[200,head],size:48,maxW:450});
cBubble('our own guardrail. i\u2019ll take it.',830,1600,{to:[1290,head],size:48,maxW:450});
text('tuan',170,1950,44);cLabel('an',1270,1780,{side:'left'});
signature();
