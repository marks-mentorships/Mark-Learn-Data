// size: 1500x2000
// out: comics/streaming/images/1-10-a-good-event.png
// kit: tools/comic-kit.js
// Reader gets: a good event is a fact with an id, a type, a time and its data, and a bad one goes to a separate topic with a reason.
cCaption('tuan\u2019s first try at an event was hard to use. they fix it together, before it is sent.',120,{size:60,maxW:1420});
text('before',250,330,52);text('after',990,330,52);
curve([[60,370],[180,355],[300,385],[445,365],[430,480],[455,590],[430,700],[320,685],[210,710],[65,690],[80,560],[55,470],[60,370]],{strokeWidth:3});
line(370,378,418,440,{strokeWidth:1.6,stroke:GREY});line(70,620,150,690,{strokeWidth:1.6,stroke:GREY});
lines(['{"type": "update",',' "id": 44,',' "time": "5pm"}'],90,470,40,70);
lines(['update what?','which 44?','5pm where?'],110,780,40,66,'start',GREY);
rect(520,365,940,545,{strokeWidth:3});
highlight(540,388,490,58);
const f=[['"event_id": "evt-0193"','to spot repeats'],['"event_type": "booking_paid"','a fact, in the past'],['"booking_id": 1044','which booking'],['"city": "Hoi An"',''],['"amount": 1400000',''],['"event_time": "2026-03-02T10:09:19Z"','when it happened, in utc']];
f.forEach(([a,b],i)=>{const y=430+i*78;text(a,550,y,40,'start');if(b)text(b,1430,i==5?y+58:y,38,'end',GREY);});
// the fork: a gate with two exits
{const g=document.getElementById('s'),n0=g.childNodes.length;
rect(560,1180,200,100,{strokeWidth:3});text('check',660,1245,46);
arrow([[660,1108],[662,1140],[660,1175]]);
arrow([[765,1215],[830,1200],[890,1185]]);text('good',825,1165,40);
rect(900,1140,470,90,{strokeWidth:3});text('topic bookings',1135,1198,40);
arrow([[765,1250],[830,1290],[890,1325]]);text('bad',800,1350,40);
rect(900,1270,500,200,{strokeWidth:3});text('topic bookings.rejected',1150,1320,40);
curve([[930,1345],[975,1338],[1025,1352],[1018,1400],[935,1396],[940,1370],[930,1345]],{strokeWidth:2.4});
line(950,1362,1000,1360,{strokeWidth:1.8});line(950,1380,995,1382,{strokeWidth:1.8});
line(970,1400,990,1415,{strokeWidth:2});rect(920,1412,460,50,{strokeWidth:2});
text('reason: missing event_id',1150,1450,38);
for(const n of [...g.childNodes].slice(n0))n.setAttribute('transform','translate(0,-190)');}
const gy=1900,s=0.52,head=gy-790*s;
person(230,gy,{s,mood:'neutral',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cLabel('an',190,gy-200,{side:'left'});cLabel('tuan',1230,gy-200,{side:'left'});
cBubble('booking 44? i remember that one. but what happened to it?',400,1270,{to:[245,head],size:44,maxW:520});
cBubble('fine. facts, not hints.',850,1530,{to:[1230,head+25],size:46,maxW:400});
signature();
