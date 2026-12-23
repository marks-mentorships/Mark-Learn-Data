// size: 1500x2000
// out: comics/capstone/images/1-07-every-page.png
// kit: tools/comic-kit.js
// Reader gets: an API sends a long answer in pages, and reading only the first one loses rows without an error.
cCaption('the bookings come from the app\u2019s API, ten at a time',140,{size:60,maxW:1000});
const ty=frame(100,300,1300,265,'terminal');
['$ curl "http://127.0.0.1:8765/v1/bookings','?updated_from=2020-01-04&updated_to=2020-01-05','&page=1"'].forEach((l,i)=>text(l,140,ty+55+i*52,40,'start'));
text('typed as one line. from 4 january, up to but not 5 january.',W/2,610,40,'middle',GREY);
highlight(942,884,336,62);
const sheet=(x,rows)=>{rect(x,670,420,400);rows.forEach((l,i)=>text(l,x+210,750+i*86,46));};
sheet(150,['page 1','10 bookings','next_page 2','total 17']);
sheet(900,['page 2','7 bookings','next_page null','total 17']);
arrow([[505,905],[700,880],[890,760]],{stroke:BLUE,strokeWidth:3.6});
text('10 + 7 = 17. the same as total?',720,1150,46);
curve([[1085,1132],[1105,1155],[1145,1108]],{strokeWidth:5,roughness:0.8});
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,pose:'point',mood:'happy',look:1,to:[330,1520]});person(1150,gy,{s,mood:'neutral',look:-1});
text('an',230,gy+75,46);text('tuan',1150,gy+75,46);
cBubble('page one looked complete.',390,1340,{to:[240,head],size:44,maxW:380});
cBubble('ask until next_page is empty. then count.',1070,1340,{to:[1148,head],size:44,maxW:510});
signature();
