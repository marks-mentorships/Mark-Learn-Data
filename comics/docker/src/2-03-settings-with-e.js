// size: 1500x2000
// out: comics/docker/images/2-03-settings-with-e.png
// kit: tools/comic-kit.js
// Reader gets: a container gets its settings as environment variables, and the postgres image uses three of them to set up your database.
cCaption('an gets a real database without installing one. three settings go in with the box.',130,{size:60,maxW:1320});
frame(60,300,1380,430,'terminal');
highlight(130,591,565,52);
lines(['$ docker run -d --name homestay-db \\','  -e POSTGRES_USER=homestay \\','  -e POSTGRES_PASSWORD=learn-docker \\','  -e POSTGRES_DB=bookings \\','  postgres:17.12-alpine'],100,440,40,63,'start');
['who logs in','the password','the database it makes'].forEach((s,i)=>{const y=503+i*63;text(s,1020,y,38,'start',GREY);line(975,y-12,1005,y-12,{stroke:GREY,strokeWidth:2.2});});
rect(480,810,540,200); text('homestay-db',750,925,54);
[[270,380,'POSTGRES_USER',560],[750,460,'POSTGRES_PASSWORD',750],[1220,340,'POSTGRES_DB',940]].forEach(([x,w,n,fx])=>{
  line(fx,1010,x,1090,{strokeWidth:2}); rect(x-w/2,1090,w,90,{strokeWidth:2.6}); ell(x,1106,14,14,{strokeWidth:2}); text(n,x,1160,38);});
text('no spaces around =',W/2,1270,40,'middle',GREY);
text('anybody who can run docker inspect can read these',W/2,1330,40,'middle',GREY);
const gy=1885,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('a whole postgres. in one command.',910,1530,{to:[360,head+30],size:52,maxW:480});
cLabel('an',250,1710,{side:'left'});
signature();
