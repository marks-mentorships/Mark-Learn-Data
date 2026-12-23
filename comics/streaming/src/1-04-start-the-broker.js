// size: 1500x2000
// out: comics/streaming/images/1-04-start-the-broker.png
// kit: tools/comic-kit.js
// Reader gets: one Docker command starts a broker on your own laptop, and rpk creates a topic, sends a message and reads it back.
cCaption('an starts a broker on the laptop and says hello.',140,{size:62});
const ty=frame(70,290,1360,1040,'terminal');
highlight(95,ty+720,240,64);
const L=(s,y)=>text(s,110,ty+y,40,'start'),N=(s,y)=>text(s,1400,ty+y,38,'end',GREY);
L('$ docker compose up -d --wait',70);N('start it',70);
L('Container streaming-redpanda Healthy',132);
L('$ ./rpk topic create hello-stream',250);N('make a topic:',312);N('a named list of messages',362);
L('$ echo "hello" | ./rpk topic produce hello-stream',450);N('send one line',512);
L("$ ./rpk topic consume hello-stream -n 1 -f '%p %o %v\\n'",600);N('read one back',662);
text('0',120,ty+765,48);text('0',175,ty+765,48);text('hello',275,ty+765,48);
[[120,'partition',185],[175,'offset',390],[275,'value',610]].forEach(([x,s,lx],i)=>{text(s,lx,ty+880,38,'middle',GREY);line(x,ty+792,lx,ty+840,{strokeWidth:1.8,stroke:GREY});});
text('some output is left out here',1400,ty+940,38,'end',GREY);
lines(['programs on this laptop use the address 127.0.0.1:19092'],750,1395,42,54,'middle');
lines(['docker compose stop keeps the data.','docker compose down -v deletes it.'],750,1460,38,50,'middle',GREY);
const gy=1900,s=0.45,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cLabel('an',255,gy-170,{side:'left'});
cBubble('one message in, one message out.',850,1680,{to:[330,head+20],size:48,maxW:500});
signature();
