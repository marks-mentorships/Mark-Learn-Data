// size: 1500x2000
// out: comics/terminal/images/2-03-cp-and-mv.png
// kit: tools/comic-kit.js
// Reader gets: cp leaves the original and makes a second file, while mv moves or renames the one file you have.
cCaption('cp copies. mv moves, and moving to a new name is how you rename.',130,{size:62,maxW:1200});
const file=(x,y,n)=>{rect(x,y,260,150);text(n,x+130,y+90,38);};
text('$ cp exports/2020/bookings.csv reports/2020/',80,370,44,'start');
text('before',220,440,40,'middle',GREY); text('after',1030,440,40,'middle',GREY);
highlight(1110,495,300,180);
text('exports/2020',220,490,38); file(90,510,'bookings.csv');
arrow([[400,585],[500,575],[640,585]]);
text('exports/2020',840,490,38); file(710,510,'bookings.csv');
text('reports/2020',1260,490,38); file(1130,510,'bookings.csv');
line(80,740,1420,740,{strokeWidth:1.8,stroke:GREY});
text('$ mv reports/2020/notes.md reports/2020/todo.md',80,830,44,'start');
text('before',220,910,40,'middle',GREY); text('after',1030,910,40,'middle',GREY);
file(90,940,'notes.md');
arrow([[400,1015],[500,1005],[640,1015]]);
file(710,940,'notes.md'); line(715,950,965,1080,{strokeWidth:4}); line(965,950,715,1080,{strokeWidth:4});
file(1130,940,'todo.md');
text('what you have goes first. where it goes comes second.',W/2,1220,44,'middle',GREY);
const gy=1880,s=0.65,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});
cBubble('now i can work on a copy. tuan\u2019s file stays safe.',850,1470,{to:[320,head+30],size:48,maxW:500});
cLabel('an',300,1710);
signature();
