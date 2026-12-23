// size: 1500x2000
// out: comics/docker/images/4-04-three-in-a-row.png
// kit: tools/comic-kit.js
// Reader gets: a job that runs once can be a step too: the API starts only after the loader has ended with code 0.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('bao wants a page to open, so the stack gets a third service',120,{size:62,maxW:1150});
text('service_healthy',485,335,38);text('service_completed_successfully',1000,385,38);
[[60,'db','healthy'],[590,'load','ended with 0'],[1120,'api','up']].forEach(([x,n,st])=>{box4(x,450,320,170);text(n,x+160,520,52);text(st,x+160,585,40,'middle',GREY);});
arrow([[395,535],[485,530],[575,535]]);arrow([[925,535],[1015,530],[1100,535]],{stroke:BLUE});
frame(60,660,1380,370,'terminal');
text('$ docker compose ps -a',100,790,40,'start');
text('NAME',100,845,40,'start');text('STATUS',620,845,40,'start');
[['homestay-api-1','Up 2 seconds'],['homestay-db-1','Up 7 seconds (healthy)'],['homestay-load-1','Exited (0) 2 seconds ago']].forEach(([n,st],i)=>{text(n,100,900+i*52,40,'start');text(st,620,900+i*52,40,'start');});
text('two of the columns',1420,1075,38,'end',GREY);
arrow([[470,1045],[400,1045],[360,1015]],{stroke:GREY,strokeWidth:2.4});text('ended is fine. it was a job.',485,1075,38,'start',GREY);
text("an\u2019s laptop",70,1124,38,'start',GREY);
frame(60,1150,1380,190,'browser','localhost:18088/cities');
highlight(150,1244,1200,62);
text('{"Da Lat": 58, "Da Nang": 43, "Hanoi": 44, "Hoi An": 51}',750,1288,40);
const gy=1880,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'happy',look:-1});
cBubble('Hoi An has 51. can i have this on my laptop?',680,1480,{to:[210,head+20],size:44,maxW:580});
cBubble('yes. you only need docker and this folder.',730,1760,{to:[1285,head+50],size:44,maxW:580});
text('bao',140,1945,44);text('an',1200,1870,44,'end');line(1215,1855,1295,1855,{strokeWidth:2.6});
signature();
