// size: 1500x2000
// out: comics/python/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about working on a whole table at once, with pandas and with SQL.
cChapter('chapter 3','whole tables','an answers linh with pandas, and meets SQL again');
// single slips, one after the other, with a loop around them
[1050,1150,1250,1350].forEach(y=>{rect(170,y,260,70,{stroke:GREY,strokeWidth:2.6});line(200,y+36,400,y+36,{stroke:GREY,strokeWidth:2});});
curve([[330,995],[500,1060],[520,1250],[460,1450],[300,1500],[130,1440],[90,1230],[130,1040],[240,995]],{stroke:GREY,strokeWidth:2.8});
line(240,995,206,974,{stroke:GREY,strokeWidth:2.8});line(240,995,210,1023,{stroke:GREY,strokeWidth:2.8});
arrow([[550,1230],[660,1200],[775,1230]],{stroke:BLUE,strokeWidth:3.6});
// one big table, held as one piece
rect(800,1040,560,400,{strokeWidth:3.6});line(800,1120,1360,1120,{strokeWidth:3});
[1200,1280,1360].forEach(y=>line(800,y,1360,y,{stroke:GREY,strokeWidth:2}));
[940,1080,1220].forEach(x=>line(x,1040,x,1440,{strokeWidth:2}));
rect(820,1500,240,110);text('pandas',940,1572,50);rect(1100,1500,240,110);text('duckdb',1220,1572,50);
signature();
