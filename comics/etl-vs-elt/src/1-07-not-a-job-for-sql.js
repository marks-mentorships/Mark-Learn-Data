// size: 1500x2000
// out: comics/etl-vs-elt/images/1-07-not-a-job-for-sql.png
// kit: tools/comic-kit.js
// Reader gets: photos, odd formats and huge logs are hard work for SQL. Many teams parse them or make them smaller before the load, for example with Spark.
cCaption('and some files are not tables at all.\nmany teams turn them into rows first.',130,{size:60});
text('made-up files',265,290,40,'middle',GREY);text('rows to load',1235,290,40,'middle',GREY);
// photo
rect(60,320,410,290,{strokeWidth:3.2});line(60,555,470,555,{strokeWidth:2.6});rect(180,430,170,125,{strokeWidth:3});
line(160,435,265,350,{strokeWidth:3});line(265,350,370,435,{strokeWidth:3});rect(240,485,50,70,{strokeWidth:2.6});ell(420,375,50,50,{strokeWidth:2.6});
text('home_2.jpg',265,662,42,'middle',GREY);
// old text line
rect(60,730,410,170,{strokeWidth:3.2});text('44#5#2#1500000',265,830,42);
text('old_system.txt',265,952,42,'middle',GREY);
// click log
rect(110,1005,410,310,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});rect(85,1022,410,310,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});rect(60,1040,410,310,{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
['10:31 open home 2','10:32 open home 2','10:33 open home 8','10:33 open home 2','...'].forEach((l,i)=>text(l,85,1095+i*56,40,'start'));
text('clicks.log, very long',265,1402,42,'middle',GREY);
// Spark
highlight(652,352,196,76);
rect(590,320,320,1030,{strokeWidth:3.8});text('Spark',750,410,66);
[['read','the size',500],['split','the text',805],['count','per home',1175]].forEach(([a,b,y])=>{text(a,750,y,48);text(b,750,y+56,48);});
[[480,500],[480,815],[530,1190]].forEach(([x,y])=>arrow([[x,y],[(x+580)/2,y-6],[582,y]],{strokeWidth:3.2}));
[500,815,1190].forEach(y=>arrow([[918,y],[965,y-6],[1015,y]],{strokeWidth:3.2}));
const small=(y,heads,vals,xs)=>{const h=62*(vals.length+1)+16;rect(1025,y,420,h,{strokeWidth:3});line(1025,y+66,1445,y+66,{strokeWidth:2.2});
  heads.forEach((t,i)=>text(t,xs[i],y+46,38,'end',GREY));vals.forEach((r,j)=>r.forEach((v,i)=>text(v,xs[i],y+112+j*62,42,'end')));};
small(430,['home','wide','high'],[['2','1200','800']],[1155,1290,1425]);
small(745,['id','amount_vnd'],[['44','1,500,000']],[1110,1420]);
small(1060,['home','clicks'],[['2','3'],['8','1'],['...','...']],[1170,1400]);
text('a drawing, not real counts',750,1935,38,'middle',GREY);
// the load comes after Spark
arrow([[1320,1332],[1316,1370],[1320,1412]],{strokeWidth:3.4});text('load',1345,1384,44,'start');
cyl(1190,1400,260,220,{strokeWidth:3.4});text('warehouse',1320,1565,42);
const gy=1885,s=0.55;
person(210,gy,{s,look:1,mood:'neutral'});
cBubble('SQL is not made for\nphotos. and we need the\ncounts, not every click.',760,1665,{to:[262,gy-690*s],size:46,maxW:800});
cLabel('tuan',258,gy-110*s);
signature();
