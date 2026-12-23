// size: 1500x2000
// out: comics/streaming/images/2-05-the-poll-loop.png
// kit: tools/comic-kit.js
// Reader gets: a consumer is a loop that asks for a message and handles three answers: nothing yet, an error, or a message.
cCaption('now an writes a reader. every reader is the same loop: ask, look, work, ask again.',130,{size:60,maxW:1440});
const top0=frame(60,270,1380,535,'editor','the reader');
highlight(300,top0+78,340,54);
const code=['while True:','    msg = consumer.poll(1.0)','    if msg is None:','        continue','    if msg.error():','        raise KafkaException(msg.error())','    event = json.loads(msg.value())','    counts[event["event_type"]] += 1'];
lines(code,110,top0+60,42,52);
// the loop: a circle with three ways out
ell(250,1035,250,250,{strokeWidth:3.4}); text('ask',250,1052,52);
arrow([[355,975],[378,1035],[360,1090]],{strokeWidth:3});
[[890,'nothing came in time: go round'],[1035,'something is wrong: stop and look'],[1180,'a message: decode it, use it']].forEach(([y,s])=>{
  arrow([[385,1035],[460,(1035+y)/2+(y-1035)*0.3],[545,y-12]],{strokeWidth:2.8});text(s,565,y,44,'start');});
rect(230,1250,1040,190); text('after 392 messages',W/2,1310,44,'middle',GREY);
[[420,'created 211'],[750,'paid 154'],[1080,'cancelled 27']].forEach(([x,s])=>text(s,x,1395,52));
lines(['a new group starts at the end by default.','set auto.offset.reset to earliest to read the old messages'],W/2,1500,38,50,'middle',GREY);
const gy=1910,s=0.45,head=gy-790*s;
person(1350,gy,{s,mood:'happy',look:-1});
cLabel('an',1305,gy-170,{side:'left'});
cBubble('nothing yet is not an error. it is just quiet.',600,1720,{to:[1295,head+60],size:46,maxW:520});
signature();
