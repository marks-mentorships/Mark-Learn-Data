// size: 1500x2000
// out: comics/docker/images/3-09-a-stack-of-two.png
// kit: tools/comic-kit.js
// Reader gets: one compose file starts a database and a loader together, on one network, where the service name is the host name.
cCaption('two services, one file, one command',150,{size:68,maxW:1300});
const e=frame(30,240,770,860,'editor','compose.yaml');
[[0,'name: homestay'],null,[0,'services:'],[1,'db:'],[2,'image: postgres:17.12-alpine'],[2,'...'],[2,'volumes:'],[3,'- pgdata:/var/lib/postgresql/data'],null,[1,'load:'],[2,'build: ./load'],[2,'environment:'],[3,'DB_HOST: db'],[3,'DB_PASSWORD: learn-docker'],null,[0,'volumes:'],[1,'pgdata:']]
  .forEach((r,i)=>r&&text(r[1],60+r[0]*45,e+46+i*45,38,'start'));
rect(840,250,630,850,{strokeLineDash:[18,14],roughness:1});text('homestay',1155,320,48);
rect(1000,380,310,150);text('load',1155,470,52);
arrow([[1155,535],[1150,610],[1155,685]],{stroke:BLUE,strokeWidth:4});
rect(1000,690,310,150);text('db',1155,780,52);
line(1155,840,1155,890);
cyl(1035,890,240,180);text('pgdata',1155,1005,44);
const t=frame(60,1120,1380,310,'terminal');
highlight(224,1362,382,50);
lines(['$ docker compose up -d --build','$ docker compose logs load','load-1  | try 1: ... Connection refused','load-1  | loaded 240 bookings'],100,t+50,38,55);
text('--build builds the image again after a code change',750,1478,38,'middle',GREY);
text('this loader tries until the database answers',750,1524,38,'middle',GREY);
const gy=1905,s=0.38,head=gy-790*s;
person(110,gy,{s,pose:'rest',mood:'happy',look:1});
person(1390,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('are all our bookings in there?',1000,1672,{to:[1360,head+40],size:44,maxW:480});
cBubble('all 240. and i typed one line.',470,1822,{to:[150,head+40],size:44,maxW:460});
text('an',110,1960,44);
cLabel('linh',1390-60*s,gy-200*s,{side:'left'});
signature();
