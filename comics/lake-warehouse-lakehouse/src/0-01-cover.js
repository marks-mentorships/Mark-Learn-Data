// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: a warehouse keeps tidy tables, a lake keeps loose files, and a lakehouse is built on the files of the lake. this comic helps you choose.
text('lake, warehouse,',750,215,130);text('lakehouse',750,365,130);
text('where should your data live?',750,480,56);
// the land and the lake
curve([[0,1262],[300,1258],[585,1260],[612,1300],[622,1560],[660,1720],[840,1780],[1150,1792],[1500,1795]],{strokeWidth:3.4});
lWave(612,1500,1310);
// warehouse
cyl(60,790,370,468);text('warehouse',245,755,56);
lTable(85,930,[['id',100,'end'],['amount',220,'end']],[[237,'3,700,000'],[238,'400,000'],[239,'3,800,000']],{size:38,rh:58});
// lake
text('lake',780,1255,56);
lFile(675,1370,240,90,['photo.jpg'],{size:42,rot:-9});
lFile(735,1490,220,90,['app.log'],{size:42,rot:7});
lFile(690,1600,300,80,['bookings.csv'],{size:42,rot:-4});
// lakehouse
text('lakehouse',1215,665,56);
lHouse(1010,840,410,325,{roof:130,stilts:250});
lList(1055,880,320,'the list',['file 1','file 2','file 3'],{size:42,hl:true});
[1,2,3].forEach(i=>lFile(1000+(i-1)*150,1430,130,130,['file',String(i)],{size:42}));
person(520,1255,{s:0.6,mood:'happy',look:1});
signature();
