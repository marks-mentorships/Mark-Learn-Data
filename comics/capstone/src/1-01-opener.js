// size: 1500x2000
// out: comics/capstone/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 brings the files and the bookings into one database file on an's laptop.
cChapter('chapter 1','get the data in','three files, one API, one database file');
[['listings.csv',200],['users.csv',540],['city_sheet.csv',880]].forEach(([n,x])=>{
  rect(x-140,900,280,280);line(x+90,900,x+140,950);
  [990,1040,1090].forEach(y=>line(x-100,y,x+100,y,{stroke:GREY,strokeWidth:2}));
  text(n,x,1155,38);});
// plug
rect(1220,990,130,110);line(1255,990,1255,935,{strokeWidth:7});line(1315,990,1315,935,{strokeWidth:7});
curve([[1285,1100],[1300,1140],[1350,1150],[1420,1120]]);
text('booking API',1275,1220,40);
// laptop
rect(420,1420,660,420,{strokeWidth:3.4});
line(420,1840,330,1910);line(1080,1840,1170,1910);line(330,1910,1170,1910);
cyl(530,1470,440,320);text('homestay.duckdb',750,1680,42);
arrow([[200,1200],[300,1350],[545,1500]]);
arrow([[540,1200],[580,1330],[660,1465]]);
arrow([[880,1200],[870,1330],[830,1465]]);
arrow([[1275,1250],[1180,1420],[985,1530]],{stroke:BLUE,strokeWidth:3.6});
signature();
