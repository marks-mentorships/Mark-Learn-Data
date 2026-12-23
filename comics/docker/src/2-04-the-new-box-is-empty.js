// size: 1500x2000
// out: comics/docker/images/2-04-the-new-box-is-empty.png
// kit: tools/comic-kit.js
// Reader gets: files a container writes belong to that container, so a new container from the same image starts without them.
cCaption('an loads three cities, removes the box, and starts a new one',130,{size:62,maxW:1200});
text('1',240,310,44,'middle',GREY); text('2',750,310,44,'middle',GREY); text('3',1260,310,44,'middle',GREY);
rect(60,390,360,350); text('homestay-db',240,445,42);
rect(130,470,220,240,{strokeWidth:2.4}); line(130,530,350,530,{strokeWidth:2});
text('city',240,515,40,'middle',GREY); lines(['Hanoi','Hoi An','Da Lat'],240,578,40,56,'middle');
arrow([[435,560],[480,550],[530,560]]);
text('docker rm -f homestay-db',750,360,38);
rect(570,390,360,350); text('homestay-db',750,445,42);
line(550,400,950,730,{strokeWidth:5}); line(950,400,550,730,{strokeWidth:5});
arrow([[970,560],[1020,550],[1070,560]]);
rect(1080,390,360,350); text('homestay-db',1260,445,42);
frame(60,785,1380,300,'terminal');
highlight(100,1006,710,54);
lines(['$ docker exec homestay-db psql -U homestay -d bookings \\','  -c "select count(*) from city"','ERROR:  relation "city" does not exist'],110,915,40,62,'start');
const gy=1885,s=0.45,head=gy-790*s;
person(330,gy,{s,mood:'unsure',look:1}); person(1170,gy,{s,look:-1});
cBubble('same name, same image. where are my cities?',370,1275,{to:[330,head-4],size:46,maxW:460});
cBubble('you started a new box. new boxes start empty.',1125,1275,{to:[1170,head-4],size:46,maxW:460});
cLabel('an',370,1740); cLabel('tuan',1130,1740,{side:'left'});
signature();
