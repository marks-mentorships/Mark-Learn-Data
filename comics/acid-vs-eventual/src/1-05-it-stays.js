// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-05-it-stays.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: durable, the D: once the app says "booked", a crash does not lose it, because the change is already in a log on disk, the write-ahead log (WAL).
cCaption('the app says "booked" to tam.\nwhat if the database crashes right after?',130,{size:62,maxW:1350});
acid(60,290,3);
text('durable',640,362,64,'start');text('finished work survives a crash',640,418,46,'start');
line(300,500,300,1280,{strokeWidth:3});
const at=(y,t)=>{ell(300,y,28,28,{fill:INK,fillStyle:'solid'});text(t,265,y+17,50,'end');};
at(560,'10:00:00');at(850,'10:00:05');at(1170,'10:02:00');
const disk=(y)=>{rect(1010,y,400,165,{strokeWidth:3.2});text('the log, on disk',1210,y+58,42,'middle',GREY);text('401, 9 july',1210,y+122,54);};
// 1: the log first, then the answer
night(380,500,200,180,'9','booked',{day:64,size:48});disk(505);
text('first the log,',790,560,46);text('then "booked"',790,618,46);
// 2: crash
boltAt(480,850,1.15);text('crash',770,840,64);text('memory is lost',770,900,46);disk(775);
// 3: back again
night(380,1090,200,180,'9','booked',{day:64,size:48});disk(1095);
arrow([[995,1185],[790,1205],[600,1185]],{stroke:BLUE});text('it reads the log',795,1150,46);
text('write-ahead log (WAL): each change goes there first',W/2,1352,46);
const gy=1860,s=0.5,head=gy-790*s;
person(170,gy,{s,look:1});person(1200,gy,{s,look:-1,mood:'happy'});
cBubble('and if the disk itself breaks?',565,1530,{to:[208,head+50],size:46,maxW:400});
cBubble('then a copy on another machine helps.',730,1793,{to:[1152,head+75],size:46,maxW:560});
cLabel('an',170+75*s,gy-190*s);cLabel('tuan',1200+75*s,gy-190*s);
signature();
