// size: 1500x2000
// out: comics/snowflake/images/4-03-iceberg.png
// kit: tools/comic-kit.js
// Reader gets: an iceberg table keeps its rows in open parquet files, so other engines can read the same table without an export.
cCaption('tuan worries about being locked in. an makes one table in an open format.',150,{size:60,maxW:1250});
text('WORK.ORDERS_ICEBERG',750,385,46);
const file=(y,label)=>{rect(462,y+18,560,110,{fill:'#fff',fillStyle:'solid',strokeWidth:2});rect(450,y+9,560,110,{fill:'#fff',fillStyle:'solid',strokeWidth:2});rect(438,y,560,110,{fill:'#fff',fillStyle:'solid'});text(label,718,y+68,38);};
highlight(455,475,525,60);
rect(438,450,560,110);rect(450,459,560,110,{strokeWidth:1.6});
text('parquet files (the rows)',718,518,40);
rect(438,620,560,110);rect(450,629,560,110,{strokeWidth:1.6});
text('metadata files',718,668,40); text('(the schema and versions)',718,712,38);
text('99 rows',718,790,42,'middle',GREY);
const eng=(x,y,n)=>{rect(x,y,270,100);text(n,x+135,y+65,44);};
eng(80,420,'Snowflake'); eng(80,660,'Spark'); eng(1150,420,'Trino'); eng(1150,660,'DuckDB');
line(350,480,438,520);line(350,700,438,660);line(1150,480,1012,520);line(1150,700,1012,660);
const y0=frame(130,850,1240,300,'editor');
lines(["CREATE ICEBERG TABLE WORK.ORDERS_ICEBERG (...)","  CATALOG = 'SNOWFLAKE'","  EXTERNAL_VOLUME = 'SNOWFLAKE_MANAGED';"],180,y0+70,40,58);
const gy=1880,s=0.48,head=gy-790*s;
person(370,gy,{s,pose:'think',mood:'unsure',look:1});
person(1130,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('tuan',325,gy-200,{side:'left'}); cLabel('an',1175,gy-200);
cBubble('so spark could read it too?',420,1300,{to:[378,head],size:46,maxW:420});
cBubble('the same files. no export.',1070,1300,{to:[1125,head],size:46,maxW:420});
signature();
