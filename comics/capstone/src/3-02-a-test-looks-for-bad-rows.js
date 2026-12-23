// size: 1500x2000
// out: comics/capstone/images/3-02-a-test-looks-for-bad-rows.png
// kit: tools/comic-kit.js
// Reader gets: a data test is a query that looks for bad rows, and no rows back means it passed.
cCaption('a data test is a query that looks for trouble',150,{size:62,maxW:1150});
// table under a magnifying glass
rect(80,300,520,330);line(80,375,600,375);[460,545].forEach(y=>line(80,y,600,y,{stroke:GREY,strokeWidth:1.8}));
[253,426].forEach(x=>line(x,300,x,630,{stroke:GREY,strokeWidth:1.8}));
ell(430,470,250,250,{strokeWidth:8});line(520,558,640,680,{strokeWidth:18});
highlight(690,352,500,68);
text('0 rows back: pass',710,400,50,'start');curve([[1225,385],[1250,410],[1295,345]],{strokeWidth:6,roughness:0.8});
text('1 row or more: fail',710,540,50,'start');line(1230,500,1290,560,{strokeWidth:6});line(1290,500,1230,560,{strokeWidth:6});
text('test',100,750,42,'start',GREY);text('the mistake it catches',560,750,42,'start',GREY);line(80,772,1420,772);
[['unique','booking 44 is there twice'],['not_null','a listing has no region'],['relationships','a booking points at a listing\nthat does not exist'],['accepted_values','a status nobody planned for']].forEach(([t,m],i)=>{
  const y=[840,920,1000,1124][i];text(t,100,y,44,'start');lines(m.split('\n'),560,y,44,54);});
const gy=1880,s=0.45,head=gy-790*s;
person(270,gy,{s,mood:'happy',look:1});person(1100,gy,{s,mood:'happy',look:-1});
text('an',270,gy+75,46);text('tuan',1100,gy+75,46);
cBubble('so an empty answer is good news?',400,1290,{to:[280,head-2],size:46,maxW:440});
cBubble('here, yes. it found nothing wrong.',1060,1310,{to:[1098,head],size:44,maxW:440});
signature();
