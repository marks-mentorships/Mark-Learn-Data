// size: 1500x2000
// out: comics/streaming/images/1-09-delivery-reports.png
// kit: tools/comic-kit.js
// Reader gets: a delivery report is how your program learns that the broker stored or refused a message.
cCaption('one letter wrong in the topic name. nothing crashes, and nothing arrives.',140,{size:62});
const ty=frame(70,260,1360,460,'editor','send.py');
text('def on_delivery(err, msg):',110,ty+70,38,'start');
text('if err:',190,ty+130,38,'start');
text('print(f"refused: {err}")',270,ty+190,38,'start');
text('producer.produce(',110,ty+280,38,'start');text('"bokings"',440,ty+280,38,'start');text(', value=value, on_delivery=on_delivery)',589,ty+280,38,'start');
text('producer.flush()',110,ty+340,38,'start');
ell(514,ty+267,150,66,{stroke:BLUE,strokeWidth:3.6});
const t2=frame(70,750,1360,390,'terminal');
text('$ python send.py',110,t2+60,40,'start');
text('(30 seconds later)',110,t2+125,40,'start',GREY);
highlight(100,t2+155,165,56);
text('refused:',110,t2+195,40,'start');text('KafkaError{code=UNKNOWN_TOPIC_OR_PART,val=3,',280,t2+195,40,'start');
text('str="Broker: Unknown topic or partition"}',110,t2+260,40,'start');
// the receipt
rect(150,1280,520,280,{strokeWidth:3});
[['stored',1350],['refused',1470]].forEach(([s,y])=>{rect(210,y,60,60,{strokeWidth:2.8});text(s,310,y+48,48,'start');});
line(218,1500,238,1522,{strokeWidth:5});line(238,1522,282,1460,{strokeWidth:5});
lines(['one report per message,','during poll() or flush()'],110,1660,40,54,'start',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(1230,gy,{s,mood:'unsure',look:-1});
cLabel('an',1185,gy-200,{side:'left'});
cBubble('without this function i would never have known.',1070,1285,{to:[1225,head],size:44,maxW:560});
signature();
