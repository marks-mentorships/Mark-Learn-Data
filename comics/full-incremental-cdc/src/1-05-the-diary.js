// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-05-the-diary.png
// kit: tools/comic-kit.js
// Reader gets: a database writes each change to a log before it changes the table files, so it can repair them after a crash. Postgres calls it the write-ahead log, WAL.
// the diary: a notebook with rings on the left
const diary=(x,y,w,h,n=Math.round(h/70))=>{rect(x+9,y+9,w,h,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});rect(x,y,w,h,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  for(let i=0;i<n;i++)ell(x,y+(i+0.5)*h/n,Math.min(44,h/n*0.8),Math.min(20,h/n*0.4),{strokeWidth:2.8});};
cCaption('how does the database itself remember? it keeps a diary.',140,{size:64,maxW:1100});
cyl(90,300,1320,1010,{strokeWidth:4});text('the database of the app',W/2,460,54);
// 1: the diary
ell(215,680,84,84,{strokeWidth:3.4});text('1',215,698,54);text('first, write it down',280,698,48,'start');
diary(190,760,520,380,6);
[['45 is new',845],['44 checked_in',935]].forEach(([t,y])=>{text(t,260,y,46,'start',GREY);line(255,y+22,670,y+22,{strokeWidth:1.5,stroke:GREY});});
highlight(245,975,425,68);text('44 checked_out',260,1027,50,'start');line(255,1049,670,1049,{strokeWidth:1.5,stroke:GREY});
text('the log, or WAL',450,1200,48);
// 2: the table file
arrow([[735,920],[785,912],[838,920]],{strokeWidth:3.6});
ell(885,680,84,84,{strokeWidth:3.4});text('2',885,698,54);text('later, change',950,680,48,'start');text('the table files',950,738,48,'start');
[24,12,0].forEach(d=>rect(865+d,790-d+20,430,330,{strokeWidth:3,fill:'#fff',fillStyle:'solid'}));
[['43','checked_out'],['44','checked_in'],['45','pending']].forEach(([a,b],i)=>{text(a,895,885+i*85,46,'start');text(b,985,885+i*85,46,'start');});
text('still old',1080,1200,48);
// the crash
const st=(x,w,a,b)=>{rect(x,1425,w,210,{strokeWidth:3.2});text(a,x+w/2,1510,50);text(b,x+w/2,1580,44);};
st(60,380,'a crash','before step 2');st(560,380,'read the diary','what is missing?');st(1060,380,'repair','redo the change');
arrow([[452,1530],[500,1527],[548,1530]],{strokeWidth:3.4});arrow([[952,1530],[1000,1527],[1048,1530]],{strokeWidth:3.4});
text('WAL: write-ahead log, the name in Postgres.',W/2,1770,52);
signature();
