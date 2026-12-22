// size: 1500x2000
// out: comics/snowflake/images/1-10-copy-into.png
// kit: tools/comic-kit.js
// Reader gets: COPY INTO loads staged files into a table and remembers them, so running it twice does not double the rows.
cCaption('COPY INTO turns the file into rows. an runs it twice, just to see.',150,{size:62,maxW:1200});
frame(90,300,1320,310,'editor');
lines(['COPY INTO RAW.RAW_ORDERS','  FROM @RAW.LANDING/raw_orders.csv','  FILE_FORMAT = (FORMAT_NAME = RAW.CSV_FMT);'],140,440,42,66);
highlight(1070,800,300,60);
[[50,'first run:','99 rows loaded'],[1030,'second run:','0 rows loaded']].forEach(([x,a,b])=>{
  rect(x,690,380,220);text(a,x+190,765,44,'middle',GREY);text(b,x+190,845,46);});
rect(500,660,460,290,{strokeWidth:3});for(let i=0;i<8;i++)ell(530+i*57,660,16,30,{strokeWidth:2});
text('files already loaded',730,740,40);line(525,765,935,765,{strokeWidth:1.8,stroke:GREY});
text('raw_orders.csv.gz',700,840,38);line(875,825,893,845,{strokeWidth:4});line(893,845,930,795,{strokeWidth:4});
const gy=1870,s=0.62,head=gy-790*s;
person(300,gy,{s,pose:'think',mood:'unsure',look:1});person(1200,gy,{s,mood:'happy',look:-1});
cLabel('tuan',255,gy-230,{side:'left'});cLabel('an',1245,gy-230);
cBubble('you ran it twice. now it\u2019s 198 rows?',390,1130,{to:[310,head],size:46,maxW:420});
cBubble('still 99. the table remembers the file for 64 days.',1070,1130,{to:[1190,head],size:46,maxW:520});
signature();
