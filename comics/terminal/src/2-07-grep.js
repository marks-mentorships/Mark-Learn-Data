// size: 1500x2000
// out: comics/terminal/images/2-07-grep.png
// kit: tools/comic-kit.js
// Reader gets: grep prints only the lines of a file that contain a word, so three errors stand out of a whole log.
cCaption('grep reads a file and prints only the lines with your word.',110,{size:60,maxW:1200});
rect(100,245,1300,445); text('server.log',750,295,42);
line(130,315,1370,315,{strokeWidth:1.8,stroke:GREY});
['2020-01-04 09:00:00 INFO health check ok, no error found','2020-01-04 09:12:31 INFO user 12 booked listing 8','2020-01-04 09:40:07 ERROR payment failed for user 7','2020-01-04 10:05:52 INFO user 5 booked listing 2','2020-01-04 10:18:20 ERROR database connection refused','2020-01-04 10:19:02 INFO database connection ok','2020-01-04 11:33:45 ERROR payment failed for user 9','2020-01-04 12:00:00 INFO health check ok, no error found']
  .forEach((l,i)=>text(l,140,362+i*44,38,'start',l.includes(' ERROR ')?INK:'#999'));
arrow([[750,696],[756,724],[750,754]]);
const y=frame(90,760,1320,390,'terminal','homestay');
highlight(252,y+14,142,48);
lines(['$ grep ERROR server.log','2020-01-04 09:40:07 ERROR payment failed for user 7','2020-01-04 10:18:20 ERROR database connection refused','2020-01-04 11:33:45 ERROR payment failed for user 9','$ grep -c ERROR server.log','3'],125,y+50,38,50);
rect(450,1510,640,250);
lines(['-c  count','-i  ignore upper and lower case','-n  show line numbers'],490,1575,38,70);
const gy=1910,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1180,gy,{s,mood:'happy',look:-1});
cBubble('did anything break that day?',330,1300,{to:[232,head-4],size:44,maxW:420});
cBubble('three errors. two are failed payments.',1100,1300,{to:[1178,head-4],size:44,maxW:520});
cLabel('tuan',270,1780); cLabel('an',1220,1780);
signature();
