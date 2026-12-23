// size: 1500x2000
// out: comics/python/images/3-07-clean-the-raw-file.png
// kit: tools/comic-kit.js
// Reader gets: clean a raw table one problem at a time, and count the rows after each step so you know where every row went.
cCaption('the raw file has every problem at once.\nan fixes one, counts, and goes on.',130,{size:60});
highlight(838,722,104,60);
// funnel
const hw=[170,145,120,95,70],fy=[300,430,560,690,820];
fy.forEach((y,i)=>line(890-hw[i],y,890+hw[i],y,{strokeWidth:3}));
line(720,300,820,820,{strokeWidth:3});line(1060,300,960,820,{strokeWidth:3});
['620','600','585','577'].forEach((n,i)=>text(n,890,382+i*130,52));
text('pd.read_csv("data/bookings_raw.csv")',30,378,38,'start');
text('.drop_duplicates()',30,508,38,'start');
text('.dropna(subset=["nights"])',30,638,38,'start');
text('pd.to_datetime(..., errors="coerce"),',30,745,38,'start');text('then',660,745,38,'start',GREY);text('.dropna(subset=["check_in"])',30,795,38,'start');
[['20 repeated rows',508],['15 without nights',638],['8 without a date',768]].forEach(([t,y])=>{arrow([[1045,y-25],[1075,y-15],[1100,y-12]]);text(t,1120,y,40,'start');});
text('the text',800,880,38,'end',GREY);text('not given',890,880,38);text('is no date,',980,880,38,'start',GREY);text('so it becomes empty first',890,926,38,'middle',GREY);
// paper with repairs
rect(40,975,940,440,{strokeWidth:3});text('same rows, repaired',510,1030,44);
['" Confirmed"','"CONFIRMED"','"confirmed "'].forEach((v,i)=>text(v,90,1085+i*52,40,'start'));
curve([[345,1060],[375,1100],[380,1138],[375,1175],[345,1200]],{strokeWidth:2.6});
arrow([[390,1138],[480,1132],[590,1138]]);text('confirmed',620,1152,40,'start');
text('.str.strip().str.lower()',400,1210,38,'start',GREY);
line(70,1245,950,1245,{stroke:GREY,strokeWidth:2});
text('"830,000"',90,1310,40,'start');arrow([[320,1298],[460,1292],[590,1298]]);text('830000',620,1312,40,'start');
text('.str.replace(",", ""), then pd.to_numeric',90,1380,38,'start',GREY);
text('the 600 rows',1230,1085,44);line(1040,1105,1420,1105,{strokeWidth:2.4});
[['confirmed','453'],['cancelled','86'],['pending','61']].forEach(([a,b],i)=>{text(a,1060,1170+i*62,42,'start');text(b,1400,1170+i*62,42,'end');});
const gy=1890,s=0.45,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});person(1270,gy,{s,look:-1});
cBubble('where did the other 43 go?',920,1560,{to:[1240,head],size:44,maxW:360});
cBubble('20 repeats, 15 without nights, 8 without a date.',570,1760,{to:[170,head+40],size:44,maxW:440});
cLabel('an',130+75*s,gy-240*s);cLabel('linh',1270-75*s,gy-240*s,{side:'left'});
signature();
