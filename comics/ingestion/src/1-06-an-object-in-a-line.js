// size: 1500x2000
// out: comics/ingestion/images/1-06-an-object-in-a-line.png
// kit: tools/comic-kit.js
// Reader gets: JSON Lines holds one object per line, and an object inside it can be opened into columns.
cCaption('payments come as one file per day. each line is one payment.',120,{size:60,maxW:1200});
text('payments_2020-01-10.jsonl',80,295,44,'start');
rect(60,315,1180,465,{strokeWidth:2.8});
highlight(120,447,690,54);
lines(['{"payment_id": "pay_0001", "booking_id": 440,'],100,370,38);
lines(['"amount": 3330000,','"method": {"type": "card", "last4": "1508"},','"paid_at": "2020-01-10T00:37:00Z"}'],130,425,38,55);
lines(['{"payment_id": "pay_0002", "booking_id": 448,'],100,590,38);
lines(['"amount": 850000,','"method": {"type": "cash"},','"paid_at": "2020-01-10T00:10:00Z"}'],130,645,38,55);
arrow([[260,790],[275,850],[260,915]]);
lines(['method.type AS method_type','method.last4 AS card_last4'],310,840,40,52);
rect(920,805,550,140,{strokeWidth:2.2});
text('Z means UTC. keep it:',1195,857,38);
text("paid_at AT TIME ZONE 'UTC'",1195,918,38);
text('raw_payments',80,965,44,'start');
rect(60,985,1060,205);
line(60,1053,1120,1053,{strokeWidth:2.4}); line(60,1121,1120,1121,{strokeWidth:1.6,stroke:GREY});
[420,780].forEach(x=>line(x,985,x,1190,{strokeWidth:2}));
[['payment_id','method_type','card_last4'],['pay_0001','card','1508'],['pay_0002','cash','NULL']].forEach((r,i)=>r.forEach((v,j)=>text(v,[240,600,950][j],1032+i*68,40)));
const gy=1900,s=0.4,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,look:-1});
cBubble('a box inside a box.\na dot opens it.',390,1350,{to:[235,head],size:44,maxW:480});
cBubble('cash has no last4. so you get NULL, not an error.',1060,1360,{to:[1265,head],size:44,maxW:440});
cLabel('an',230+60*s,gy-380*s);
cLabel('tuan',1270-60*s,gy-380*s,{side:'left'});
signature();
