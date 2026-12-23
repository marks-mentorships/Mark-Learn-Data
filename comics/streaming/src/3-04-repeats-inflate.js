// size: 1500x2000
// out: comics/streaming/images/3-04-repeats-inflate.png
// kit: tools/comic-kit.js
// Reader gets: an event can be delivered twice, so count each event_id once before you add up money.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
const p3tick=(x,y,k=1)=>{line(x,y,x+18*k,y+22*k,{strokeWidth:4.5});line(x+18*k,y+22*k,x+55*k,y-28*k,{strokeWidth:4.5});};
const p3cross=(x,y,r=28,c=INK)=>{line(x-r,y-r,x+r,y+r,{stroke:c,strokeWidth:4});line(x-r,y+r,x+r,y-r,{stroke:c,strokeWidth:4});};
cCaption('hoa is happy about the revenue. an is not so sure.',150,{size:64,maxW:1100});
const xs=[90,420,690,990,1320];
highlight(130,470,250,135);
text('raw_events',90,370,44,'start',GREY);
rect(90,390,1230,230);line(90,465,1320,465,{strokeWidth:2.6});line(90,542,1320,542,{strokeWidth:1.6,stroke:GREY});
xs.slice(1,4).forEach(x=>line(x,390,x,620,{strokeWidth:2}));
['event_id','booking_id','amount','kafka_offset'].forEach((h,i)=>text(h,(xs[i]+xs[i+1])/2,442,42));
[['evt-0069','1096','2400000','28'],['evt-0069','1096','2400000','29']].forEach((r,j)=>r.forEach((v,i)=>text(v,(xs[i]+xs[i+1])/2,518+j*75,44)));
arrow([[1405,575],[1380,660],[1185,692]],{strokeWidth:2.6});
// bracket
curve([[1345,480],[1385,495],[1375,535],[1415,545],[1375,555],[1385,600],[1345,610]],{strokeWidth:2.8,roughness:0.6});
text('one payment, sent twice: the app tried again',700,705,44);
text('every row: 241,600,000',690,815,54);line(378,801,1002,791,{strokeWidth:4});
text('each event once: 227,400,000',690,905,58);p3tick(1140,890,1.1);
const cy=frame(70,960,1360,270,'editor');
lines(['FROM (SELECT DISTINCT event_id, event_type, city, amount','      FROM raw_events)',"WHERE event_type = 'booking_paid'"],110,cy+54,40,56);
text('19 of the 373 events came twice',750,1280,40,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(180,gy,{s,pose:'wave',mood:'happy',look:1});
person(1320,gy,{s,pose:'rest',mood:'unsure',look:-1});
cBubble('241 million! best day ever.',600,1430,{to:[215,head-5],size:48,maxW:520});
cBubble('14 million of it is counted twice.',820,1705,{to:[1290,head-5],size:48,maxW:480});
cLabel('hoa',180+70*s,gy-200*s);
cLabel('an',1320-70*s,gy-200*s,{side:'left'});
signature();
