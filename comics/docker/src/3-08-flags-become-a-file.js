// size: 1500x2000
// out: comics/docker/images/3-08-flags-become-a-file.png
// kit: tools/comic-kit.js
// Reader gets: Docker Compose reads the same settings from a file called compose.yaml, so you stop typing long commands.
cCaption('an is tired of typing it. docker compose reads it from a file.',120,{size:60,maxW:1300});
// crumpled paper
const P=[[190,270],[520,255],[800,285],[1060,260],[1045,420],[1070,540],[1050,720],[760,700],[500,725],[200,705],[215,560],[185,430],[190,270]];
P.slice(1).forEach((p,i)=>line(P[i][0],P[i][1],p[0],p[1]));
line(1060,260,990,330,{stroke:GREY,strokeWidth:2});
lines(['docker run -d','--name homestay-db','-e POSTGRES_USER=homestay','-e POSTGRES_PASSWORD=learn-docker','-e POSTGRES_DB=bookings','-v pgdata:/var/lib/postgresql/data','postgres:17.12-alpine'],245,325,38,57);
const e=frame(470,755,970,765,'editor','compose.yaml');
const rows=[[0,'name: homestay'],null,[0,'services:'],[1,'db:'],[2,'image: postgres:17.12-alpine'],[2,'environment:'],[3,'POSTGRES_USER: homestay'],[3,'POSTGRES_PASSWORD: learn-docker'],[3,'POSTGRES_DB: bookings'],[2,'volumes:'],[3,'- pgdata:/var/lib/postgresql/data'],null,[0,'volumes:'],[1,'pgdata:']];
const Y=i=>e+48+i*48;
highlight(535,Y(3)-36,78,48);
rows.forEach((r,i)=>r&&text(r[1],500+r[0]*45,Y(i),38,'start'));
const join=pts=>curve(pts,{stroke:GREY,strokeWidth:2.4,roughness:0.8});
join([[235,370],[60,520],[70,850],[535,Y(3)-12]]);
// one bracket for the three -e flags
line(232,412,220,412,{stroke:GREY});line(220,412,220,545,{stroke:GREY});line(220,545,232,545,{stroke:GREY});
join([[220,478],[105,600],[130,950],[580,Y(5)-12]]);
join([[235,598],[150,700],[170,1100],[580,Y(9)-12]]);
join([[640,655],[1230,690],[1330,850],[1070,Y(4)-12]]);
text('$ docker compose up -d',120,1610,46,'start');
text('spaces, never tabs',120,1675,42,'start',GREY);
const gy=1900,s=0.42,head=gy-790*s;
person(1300,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('now it lives in git, not in my memory.',850,1780,{to:[1255,head+40],size:44,maxW:440});
cLabel('an',1300+50*s,gy-330*s);
signature();
