// size: 1500x2000
// out: comics/dbt/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about doing less work: building only what is new or changed, and writing shared logic once.
const y0=cChapter('chapter 3','big tables, shared logic','five practice bookings were easy.\nthe real table has 100 million.');
// tiny table, 5 rows
rect(400,1560,230,250,{strokeWidth:2.8});
[1,2,3,4].forEach(i=>line(400,1560+i*50,630,1560+i*50,{strokeWidth:2}));
text('5 bookings',515,1865,44);
// a very tall stack of rows
rect(820,y0+90,300,1810-y0-90,{strokeWidth:3});
for(let y=y0+120;y<1810;y+=30)line(820,y,1120,y,{strokeWidth:1.6});
text('100M bookings',970,1865,44);
text('+10,000 a day',1150,y0+150,40,'start',GREY);
const gy=1880,s=0.5;
person(170,gy,{s,pose:'rest',mood:'unsure',look:1});
cLabel('an',170-60*s,gy-380*s,{side:'left'});
signature();
