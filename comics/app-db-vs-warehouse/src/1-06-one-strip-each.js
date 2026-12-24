// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-06-one-strip-each.png
// kit: tools/comic-kit.js
// Reader gets: a column store keeps each column in its own strip, so the same sum reads one strip: 42 MB, where the row store reads 1,211 MB.
cCaption('the warehouse cuts the table the other way:\none strip per column.',140,{size:62,maxW:1400});
cyl(50,290,850,970,{strokeWidth:3.6});
const strip=(x,y,w,name,vals,end)=>{rect(x,y,w,610,{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  text(name,x+w/2,y+50,38,'middle',GREY);line(x,y+72,x+w,y+72,{strokeWidth:2.2});
  vals.forEach((v,i)=>end?text(v,x+w-22,y+126+i*63,42,'end'):text(v,x+w/2,y+126+i*63,42));text('...',x+w/2,y+126+7*63,42,'middle',GREY);};
strip(75,520,86,'id',['42','43','44','45','46','47','48']);
strip(177,520,184,'platform',['web','web','web','ios','web','android','android']);
strip(377,520,290,'state',['checked_out','checked_out','checked_out','cancelled','checked_out','checked_out','checked_out']);
// the place where the pulled strip was
rect(685,520,190,610,{strokeWidth:2.4,stroke:GREY,strokeLineDash:[14,12],roughness:0.8});
arrow([[770,820],[850,800],[935,815]],{stroke:BLUE,strokeWidth:4});
strip(950,520,250,'amount_vnd',['3,000,000','3,000,000','1,500,000','1,800,000','6,600,000','2,400,000','2,800,000'],true);
text('12 columns, 12 strips. here are 4.',475,1184,42);
const gy=1260,s=0.8;
person(1340,gy,{s,look:-1,mood:'happy'});
// hide the hanging arm: this one holds the strip
rect(1285,866,32,160,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
curve([[1324,870],[1270,875],[1212,860]],{strokeWidth:2.8});ell(1206,859,20,18,{strokeWidth:2.2,fill:'#fff',fillStyle:'solid'});
cLabel('an',1295,1215,{side:'left',size:44});
cBubble('one strip. the\nrest stays shut.',1195,392,{to:[1335,618],size:42,maxW:480});
// bars to scale: 1,211 MB = 1200 px
text('the same sum reads:',60,1400,50,'start');
text('row store (Postgres)',60,1480,46,'start');text('1,211 MB',1260,1480,54,'end');
rect(60,1512,1200,88,{fill:'#bbb',fillStyle:'hachure',strokeWidth:3});
text('column store (DuckDB)',60,1700,46,'start');
highlight(52,1716,62,104);rect(60,1724,42,88,{strokeWidth:3});
text('42 MB, 29 times less',135,1768,54,'start');
text('one reason is the strip. the next page has another.',135,1832,44,'start');
text('measured on one laptop, 10 million made-up bookings',60,1940,38,'start',GREY);
signature();
