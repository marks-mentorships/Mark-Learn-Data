// size: 1500x2000
// out: comics/docker/images/2-05-named-volume.png
// kit: tools/comic-kit.js
// Reader gets: a named volume is storage outside the container, so a new container with the same volume sees the old data.
cCaption('so an keeps the data outside the box',130,{size:62,maxW:1300});
frame(60,220,1380,330,'terminal');
lines(['$ docker run -d --name homestay-db ... \\','  -v homestay-pgdata:/var/lib/postgresql/data \\','  postgres:17.12-alpine'],110,400,42,62,'start');
text('the three -e settings from before',640,330,38,'start',GREY);
line(851,342,851,384,{stroke:GREY,strokeWidth:2.4});
highlight(580,716,340,58);
cyl(540,620,420,420); text('homestay-pgdata',750,758,42);
lines(['Hanoi','Hoi An','Da Lat'],750,850,42,60,'middle');
const G={stroke:GREY};
text('old',210,680,40,'middle',GREY); rect(60,710,300,200,G); text('homestay-db',210,825,42,'middle',GREY);
line(50,700,370,920,{stroke:GREY,strokeWidth:5}); line(370,700,50,920,{stroke:GREY,strokeWidth:5});
line(360,790,540,790,G); line(360,830,540,830,G);
text('new',1290,680,40,'middle',GREY); rect(1140,710,300,200); text('homestay-db',1290,825,42);
line(960,790,1140,790,{stroke:BLUE,strokeWidth:4}); line(960,830,1140,830,{stroke:BLUE,strokeWidth:4});
frame(60,1080,1380,300,'terminal');
lines(['$ docker exec homestay-db psql -U homestay -d bookings \\','  -At -c "select count(*) from city"','3'],110,1215,40,62,'start');
const gy=1885,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('boxes come and go. the volume stays.',910,1560,{to:[360,head+40],size:52,maxW:500});
cLabel('an',250,1720,{side:'left'});
signature();
