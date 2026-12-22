// size: 1500x2000
// out: comics/snowflake/images/2-02-variant.png
// kit: tools/comic-kit.js
// Reader gets: a VARIANT column stores JSON as it arrives, a colon reads a key and a double colon turns the value into a normal type.
cCaption('the shop also sends events, and they are JSON, not a tidy table',150,{size:60,maxW:1300});
// one event on a paper, the table it lands in beside it
rect(60,300,800,300,{strokeWidth:3});
lines(['{"order_id": 1, "event": "placed",',' "at": "2018-11-24T04:03:12+00:00",',' "items": [{"sku": "SKU-229", "qty": 2,','            "price": 88.9}]}'],90,385,38,58);
arrow([[872,450],[905,448],[945,450]],{strokeWidth:3});
text('RAW.ORDER_EVENTS',1200,345,42);
rect(960,370,460,190,{strokeWidth:3}); line(960,435,1420,435,{strokeWidth:2.4});
text('v VARIANT',1190,417,42); text('{ ... }',1190,483,38); text('{ ... }',1190,537,38);
text('117 rows',1190,625,42,'middle',GREY);
const L=250,R=900;
highlight(L-10,806,345,60);
ell(R+55,925,190,82,{stroke:BLUE,strokeWidth:3.6});
[['v:event','"placed"',760],['v:event::STRING','placed',850],['v:Event','NULL',940]].forEach(([e,r,y])=>{
  text(e,L,y,46,'start');arrow([[740,y-15],[790,y-15],[840,y-15]],{strokeWidth:2.4});text(r,R,y,46,'start');});
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'unsure',look:1}); person(1130,gy,{s,mood:'happy',look:-1,pose:'wave'});
cLabel('tuan',305,gy-200); cLabel('an',1175,gy-200);
cBubble('why is the last one NULL?',330,1240,{to:[270,head],size:44,maxW:420});
cBubble('capital E. key names are case-sensitive, and a typo is no error.',1000,1240,{to:[1125,head],size:44,maxW:620});
signature();
