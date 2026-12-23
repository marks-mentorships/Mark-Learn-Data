// size: 1500x2000
// out: comics/ingestion/images/1-05-try-cast.png
// kit: tools/comic-kit.js
// Reader gets: TRY_CAST turns text it cannot read into NULL without a word, so count the values before and after.
cCaption('next, a clean table with real types. one function hides its mistakes.',140,{size:60,maxW:1200});
text("CAST('12,5' AS DECIMAL(5,2))",60,390,40,'start');
arrow([[720,378],[790,374],[870,378]]);
const oct=(x,y,r)=>add(rc.polygon([0,1,2,3,4,5,6,7].map(i=>[x+r*Math.cos((i+0.5)*Math.PI/4),y+r*Math.sin((i+0.5)*Math.PI/4)]),O()));
oct(945,378,55); text('stop',945,392,40);
lines(['error,','everything stops'],1025,365,40,52);
text("TRY_CAST('12,5' AS DECIMAL(5,2))",60,560,40,'start');
arrow([[720,548],[790,544],[870,548]]);
text('NULL',960,564,52);
lines(['no error,','value gone'],1070,535,40,52);
text('TRY_CAST(replace(',60,710,40,'start');
text("commission_pct, ',', '.') AS DECIMAL(5,2))",100,765,40,'start');
arrow([[900,750],[960,746],[1040,750]]);
text('12.50',1160,766,52);
highlight(1000,900,300,90);
[['rows 12',80],['with text 11',410],['numbers 7',1010]].forEach(([t,x],i)=>{rect(x,890,i===1?330:280,110,{strokeWidth:2.6});text(t,x+(i===1?165:140),962,48);});
line(1150,1010,1150,1030,{strokeWidth:2});
arrow([[1150,1010],[1150,1070],[1150,1130]]); text('after replace',1125,1085,42,'end');
rect(1000,1140,300,110,{strokeWidth:2.6}); text('numbers 10',1150,1212,48);
text('the last one is n/a. it stays NULL.',80,1210,42,'start',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('four values vanished, and nothing complained. so i count.',860,1425,{to:[350,head],size:46,maxW:560});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
