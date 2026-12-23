// size: 1500x2000
// out: comics/streaming/images/1-08-flush.png
// kit: tools/comic-kit.js
// Reader gets: produce() only puts a message in a queue in memory, and flush() waits until the broker has it.
cCaption('an writes a first producer. it says done. the topic is empty.',130,{size:62});
const ty=frame(70,250,1360,410,'editor','send.py');
highlight(95,ty+215,440,60);
text('for booking_id in (1105, 1106, 1107):',110,ty+65,38,'start');
text('value = json.dumps({"booking_id": booking_id}).encode()',190,ty+125,38,'start');
text('producer.produce("bookings-test", value=value)',190,ty+185,38,'start');
text('producer.flush()',110,ty+258,44,'start');
text('print("done")',110,ty+320,38,'start');
arrow([[760,ty+270],[650,ty+255],[550,ty+248]],{strokeWidth:2.8});
text('just added',775,ty+282,38,'start',GREY);
rect(90,690,540,270,{strokeWidth:3});text('your program',360,745,44);
rect(130,775,460,160,{strokeWidth:2.2});text('a queue in memory',360,822,38);
[170,305,440].forEach(x=>{rect(x,850,110,66,{strokeWidth:2.4});line(x,850,x+55,888,{strokeWidth:2});line(x+55,888,x+110,850,{strokeWidth:2});});
arrow([[645,830],[800,805],[985,830]],{strokeWidth:3});text('in the background',815,775,38,'middle',GREY);
rect(1000,750,380,160,{strokeWidth:3});text('the broker',1190,845,48);
text('what it printed without flush:',80,1015,40,'start',GREY);
const t2=frame(70,1035,1360,265,'terminal');
lines(['done','... Producer terminating with 3 messages (60 bytes) still in queue or','transit: use flush() to wait for outstanding message delivery'],100,t2+50,38,54);
const gy=1900,s=0.52,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1270,gy,{s,mood:'neutral',look:-1});
cLabel('an',190,gy-200,{side:'left'});cLabel('tuan',1305,gy-200,{size:40});
cBubble('it said done!',500,1405,{to:[265,head+10],size:48,maxW:400});
cBubble('your program was done. the messages were still in its pocket.',760,1680,{to:[1215,head+50],size:44,maxW:500});
signature();
