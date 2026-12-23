// size: 1500x2000
// out: comics/python/images/3-09-load-it-twice.png
// kit: tools/comic-kit.js
// Reader gets: a load script will run again one day, so build the table new each time instead of adding the same rows.
const cd3=(arr,x,y,sz=38,lh=50)=>arr.forEach((s,i)=>{const b=s.trimStart();text(b,x+(s.length-b.length)*sz*0.55,y+i*lh,sz,'start');});
cCaption('an keeps the table in a file.\nthen the script runs twice by accident.',140,{size:60});
highlight(890,455,170,70);
const lane=(y,code,a,b)=>{text(code,170,y,42,'start');
  cyl(380,y+40,230,200);text('run 1',495,y+285,38,'middle',GREY);text(a,495,y+175,52);
  arrow([[650,y+140],[730,y+130],[820,y+140]]);
  cyl(860,y+40,230,200);text('run 2',975,y+285,38,'middle',GREY);text(b,975,y+175,52);};
lane(340,'INSERT INTO bookings SELECT ...','600','1200');
line(60,330,130,400,{strokeWidth:6});line(130,330,60,400,{strokeWidth:6});
text('same result however often it runs: idempotent',750,695,42,'middle',GREY);
lane(780,'CREATE OR REPLACE TABLE bookings AS SELECT ...','600','600');
curve([[55,775],[80,800],[92,810]],{strokeWidth:6});curve([[92,810],[112,765],[145,730]],{strokeWidth:6});
frame(60,1085,1380,140,'editor');
text('with duckdb.connect("workspace/homestay.duckdb") as con:',95,1203,40,'start');
text('the table stays in this file after the script ends',750,1272,40,'middle',GREY);
const gy=1910,s=0.52,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});person(1200,gy,{s,mood:'happy',look:-1});
cBubble('every booking is in there twice.',560,1420,{to:[205,head],size:46,maxW:400});
cBubble('scripts run again. build it new, do not add.',700,1710,{to:[1150,head+40],size:44,maxW:440});
cLabel('an',170+75*s,gy-300*s);cLabel('tuan',1200-75*s,gy-300*s,{side:'left'});
signature();
