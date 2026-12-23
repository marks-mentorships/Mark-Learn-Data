// size: 1500x2000
// out: comics/streaming/images/2-06-poison-message.png
// kit: tools/comic-kit.js
// Reader gets: one message that cannot be read must not stop the stream: put it aside in a dead letter queue and go on.
cCaption('tuan sends one broken message to the test topic. an\u2019s reader stops, restarts, and stops again.',120,{size:60,maxW:1500});
const g0=svg.childNodes.length;
text('bookings-test',80,360,44,'start');
[['evt-0002','booking_created','1105'],['evt-0004','booking_created','1116'],['evt-0011','booking_paid','1116']].forEach((c,i)=>{const x=22+i*318;rect(x,390,318,190,{roughness:1});
  c.forEach((v,j)=>text(v,x+159,450+j*52,38));text(String(i),x+159,625,38,'middle',GREY);});
const cx=1230,cy=490,pts=[];for(let i=0;i<24;i++){const a=i*Math.PI/12,k=i%2?0.8:1;pts.push([cx+Math.cos(a)*232*k,cy+Math.sin(a)*135*k]);}
add(rc.polygon(pts,O({roughness:0.8})));
text('not json at all',cx,505,44);text('3',cx,655,38,'middle',GREY);
text('Expecting value: line 1 column 1 (char 0)',1420,710,38,'end');
const top0=frame(40,760,1110,430,'editor','the fix');
const code=['try:','    event = json.loads(msg.value())','except ValueError as e:','    producer.produce("bookings-test.dlq", value=msg.value(),','                     headers=[("error", str(e))])','    continue'];
lines(code,70,top0+60,38,56);
arrow([[1290,735],[1330,950],[1270,1225]],{stroke:BLUE,strokeWidth:3.6});
highlight(940,1245,500,170);
line(960,1250,990,1400);line(990,1400,1390,1400);line(1390,1400,1420,1250);
rect(1110,1290,160,95,{strokeWidth:2.4});line(1110,1290,1190,1345,{strokeWidth:2});line(1190,1345,1270,1290,{strokeWidth:2});
text('bookings-test.dlq',1190,1450,42);
lines(['dead letter queue: the same','bytes, and the reason'],1190,1500,38,48,'middle');
[...svg.childNodes].slice(g0).forEach(n=>n.setAttribute('transform','translate(0,-70)'));
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,pose:'think',mood:'unsure',look:1}); person(1330,gy,{s,mood:'happy',look:-1});
cLabel('an',215,gy-190); cLabel('tuan',1285,gy-190,{side:'left'});
cBubble('one bad message, and it never gets past it.',535,1340,{to:[190,head-8],size:44,maxW:390});
cBubble('that is a poison message. put it aside, keep going.',750,1745,{to:[1270,head+70],size:44,maxW:430});
signature();
