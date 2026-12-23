// size: 1500x2000
// out: comics/streaming/images/1-03-app-broker-reader.png
// kit: tools/comic-kit.js
// Reader gets: the app writes to a broker and readers read from it, so nobody has to wait for anybody else.
cCaption('tuan\u2019s app does not call an. it hands every event to a broker in the middle.',150,{size:62});
// the app
rect(110,560,190,330,{strokeWidth:3});line(175,590,235,590,{strokeWidth:2.4});ell(205,848,34,34,{strokeWidth:2.4});
lines(['the app:','producer'],205,955,44,56,'middle');
// the broker
highlight(565,450,370,70);
rect(470,420,560,550,{strokeWidth:3});text('the broker',750,500,56);
[0,1,2,3,4].forEach(i=>{rect(495+i*102,650,102,100,{strokeWidth:2.8});text(String(i),546+i*102,800,38,'middle',GREY);});
text('Redpanda',750,590,48);
lines(['speaks the','Kafka protocol'],750,870,40,54,'middle',GREY);
arrow([[310,700],[390,685],[460,700]]);
// readers
rect(1140,450,290,130,{strokeWidth:3});text('alerts',1285,532,46);
rect(1140,840,290,130,{strokeWidth:3});text('revenue table',1285,920,42);
text('z z z',1400,420,48,'end',GREY);
arrow([[1140,540],[1000,580],[860,645]]);arrow([[1140,880],[1095,770],[1012,702]]);
lines(['readers:','consumers'],1285,1030,44,56,'middle');
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'neutral',look:1});person(1260,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',220,gy-200,{side:'left'});cLabel('an',1305,gy-200);
cBubble('what if my program is asleep?',1000,1240,{to:[1250,head],size:46,maxW:560});
cBubble('the app does not notice. the events wait for you.',730,1640,{to:[305,head+40],size:44,maxW:620});
signature();
