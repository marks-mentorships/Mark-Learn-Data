// size: 1500x2000
// out: comics/airflow/images/4-10-observability.png
// kit: tools/comic-kit.js
// Reader gets: The UI answers the morning questions: what ran, what failed, how long it took, and why.
cCaption('monday, 7 am. one page tells an how the night went.',140,{size:62});
highlight(120,628,1180,64);
frame(80,290,1340,470,'browser','http://localhost:8091');
text('bookings_daily',150,420,44,'start');
['run after','state','duration'].forEach((t,i)=>text(t,[150,600,1000][i],490,40,'start',GREY));
line(140,510,1340,510,{strokeWidth:2});
[['2026-04-27','success','4 min'],['2026-04-26','success','4 min'],['2026-04-25','failed','18 min'],['2026-04-24','success','3 min']].forEach((r,i)=>{const y=556+i*55+(i>1?8:0);
  r.forEach((v,j)=>text(v,[150,600,1000][j],y,42,'start'));
  if(r[1]==='failed'){line(770,y-30,800,y,{strokeWidth:4});line(800,y-30,770,y,{strokeWidth:4});}
  else{line(770,y-14,782,y,{strokeWidth:4});line(782,y,806,y-32,{strokeWidth:4});}});
text('did it run?',420,840,42);arrow([[525,825],[590,812],[630,772]]);
text('is it getting slower?',930,840,42);arrow([[1040,800],[1052,788],[1055,770]]);
rect(480,890,920,120);text('ConnectionError: pay.example.com',940,965,44);
arrow([[1200,645],[1300,760],[1290,885]],{stroke:BLUE,strokeWidth:3.4});
text('why did it fail?',250,965,42);arrow([[405,950],[440,945],[475,950]]);
const gy=1860,s=0.6,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1270,gy,{s,mood:'happy',look:-1});
cBubble('my dashboard was ready before my coffee.',390,1180,{to:[240,head],size:46,maxW:450});
cBubble("and when it isn't, i know why.",1110,1180,{to:[1260,head],size:46,maxW:400});
cLabel('linh',290,gy-200);cLabel('an',1210,gy-200,{side:'left'});
signature();
