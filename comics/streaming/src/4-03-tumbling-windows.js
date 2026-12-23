// size: 1500x2000
// out: comics/streaming/images/4-03-tumbling-windows.png
// kit: tools/comic-kit.js
// Reader gets: a tumbling window is a fixed slice of time, and an event belongs to the slice you get by rounding its time down.
cCaption('to count a stream, cut the time into equal slices. each event falls into exactly one.',140,{size:62});
['09:00','09:15','09:30','09:45'].forEach((n,i)=>{rect(130+i*310,450,310,230,{strokeWidth:3});text(n,285+i*310,520,52);});
text('09:00 utc',130,740,40,'start',GREY);text('10:00 utc',1370,740,40,'end',GREY);
line(750,420,750,750,{strokeWidth:6,roughness:0.8});
ell(720,620,30,30,{fill:INK,fillStyle:'solid'});ell(785,620,30,30,{fill:INK,fillStyle:'solid'});
text('09:29:59',520,840,46);arrow([[570,795],[650,720],[710,645]]);
text('09:30:00',990,840,46);arrow([[940,795],[860,720],[797,645]]);
text('the start is inside, the end is not',W/2,940,50);
text('round down. in DuckDB:',110,1070,44,'start');
highlight(100,1108,1045,66);
text('time_bucket(INTERVAL 15 MINUTE, event_time)',110,1155,46,'start');
text('09:29:59',110,1240,44,'start',GREY);arrow([[320,1225],[380,1224],[440,1225]],{stroke:GREY});text('09:15:00',470,1240,44,'start',GREY);
const gy=1880,s=0.6,head=gy-790*s;
const sx=1100+20*s,sy=gy-488*s;
person(1100,gy,{s,pose:'point',to:[sx-170,sy-190],mood:'happy',look:-1});
cLabel('an',1150,1700);
cBubble('one second later, and it is in the next box.',470,1680,{to:[1040,1560],size:48,maxW:500});
signature();
