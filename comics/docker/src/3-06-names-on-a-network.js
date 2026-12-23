// size: 1500x2000
// out: comics/docker/images/3-06-names-on-a-network.png
// kit: tools/comic-kit.js
// Reader gets: on a network you create, containers find each other by name.
cCaption('the loader must reach the database. each one sits in its own box.',140,{size:62,maxW:1300});
ell(750,540,1420,500,{strokeLineDash:[18,14],roughness:1});
text('homestay-net',750,370,46);
rect(160,455,360,170);text('homestay-db',340,555,46);
rect(980,455,360,170);text('a second box',1160,555,46);
arrow([[980,560],[750,580],[525,560]],{stroke:BLUE,strokeWidth:4});
text('hello, homestay-db',750,510,42);
const t=frame(80,850,1340,420,'terminal');
lines(['$ docker network create homestay-net','$ docker run -d --name homestay-db --network homestay-net ...','$ docker run --rm --network homestay-net \\','  postgres:17.12-alpine pg_isready -h homestay-db'],120,t+60,38,58);
highlight(108,t+260,800,58);
text('homestay-db:5432 - accepting connections',120,t+302,38,'start');
text('pg_isready asks: do you accept connections?',750,1335,40,'middle',GREY);
text('on the default network, names do not work',750,1390,40,'middle',GREY);
const gy=1905,s=0.52,head=gy-790*s;
person(160,gy,{s,pose:'think',mood:'happy',look:1});
person(1340,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('the box\u2019s name is its address?',500,1540,{to:[200,head+30],size:46,maxW:360});
cBubble('yes. but both boxes must be on the network.',860,1778,{to:[1285,head+35],size:46,maxW:440});
cLabel('an',160+60*s,gy-330*s);
cLabel('tuan',1340-40*s,gy-250*s,{side:'left'});
signature();
