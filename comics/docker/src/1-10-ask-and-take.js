// size: 1500x2000
// out: comics/docker/images/1-10-ask-and-take.png
// kit: tools/comic-kit.js
// Reader gets: docker inspect answers one exact question about a container, and docker cp takes a file out, even when it is stopped.
cCaption('the report box has finished. the file is still inside it.',150,{size:62,maxW:1200});
let ty=frame(30,320,1440,250,'terminal','ask one fact');
text("$ docker inspect --format '{{.State.Status}}' homestay-report",70,ty+75,40,'start');text('exited',70,ty+145,40,'start');
rect(230,640,500,200,{strokeWidth:3.4});rect(210,615,540,50,{fill:'#fff',fillStyle:'solid'});text('homestay-report',480,760,46);
arrow([[745,740],[830,710],[925,730]],{stroke:BLUE,strokeWidth:3.6});
rect(945,640,280,210,{strokeWidth:2.8});text('summary.csv',1085,705,40);[750,785,815].forEach(y=>line(975,y,1195,y,{strokeWidth:2}));
ty=frame(30,900,1000,560,'terminal','take one file');
highlight(52,ty+28,930,60);
text('$ docker cp homestay-report:/out/summary.csv .',65,ty+70,38,'start');
['$ cat summary.csv','city,bookings','Hanoi,44','Da Nang,43','Hoi An,51','Da Lat,58'].forEach((t,i)=>text(t,65,ty+135+i*60,38,'start'));
[['docker exec needs a running box. docker cp does not.',1010],['do this before docker rm',1300]].forEach(([t,y])=>
  cWrap(t,400,38).forEach((l,i)=>text(l,1260,y+i*50,38,'middle',GREY)));
const gy=1925,s=0.45,head=gy-790*s;
person(300,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('rescued. now i can remove the box.',890,1650,{to:[380,1620],size:48,maxW:520});
cLabel('an',300-70*s,gy-380*s,{side:'left'});
signature();
