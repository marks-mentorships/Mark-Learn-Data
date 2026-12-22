// size: 1500x2000
// out: comics/snowflake/images/2-07-stream-and-task.png
// kit: tools/comic-kit.js
// Reader gets: a stream lists only the rows that changed, and a task runs the SQL that applies them, only when there is something to do.
const tb=(x,y,cw,rh,rows,sz=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.7,sz,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('three new orders and one update. an processes only those, not the whole table.',130,{size:60,maxW:1360});
text('WORK.ORDERS_STREAM',80,290,44,'start');
tb(80,310,[150,250,220,240],62,[['ID','STATUS','ACTION','ISUPDATE'],['1','returned','DELETE','TRUE'],['1','completed','INSERT','TRUE'],['1001','placed','INSERT','FALSE'],['1002','placed','INSERT','FALSE'],['1003','placed','INSERT','FALSE']]);
curve([[955,378],[985,388],[985,424],[1005,434],[985,444],[985,484],[955,494]],{strokeWidth:2.8});
lines(['one update =','two rows'],1025,425,42,54);
lines(['real column names:','METADATA$ACTION,','METADATA$ISUPDATE'],1025,575,38,50,'start',GREY);
arrow([[480,695],[490,730],[495,775]],{stroke:BLUE,strokeWidth:4});
highlight(90,973,1340,54);
rect(70,785,1360,315,{strokeWidth:2.6});
lines(['CREATE TASK WORK.APPLY_ORDERS','  WAREHOUSE = LEARN_WH',"  SCHEDULE = '60 MINUTES'","  WHEN SYSTEM$STREAM_HAS_DATA('WORK.ORDERS_STREAM')",'AS MERGE INTO WORK.ORDERS_CURRENT ...'],110,845,42,56);
lines(['a new task starts suspended.','ALTER TASK ... RESUME starts the schedule.'],750,1145,38,46,'middle',GREY);
const gy=1920,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'unsure',look:1}); person(1130,gy,{s,mood:'happy',look:-1,pose:'wave'});
cLabel('tuan',225,gy-180,{side:'left'}); cLabel('an',1175,gy-180);
cBubble('and when nothing changed?',390,1330,{to:[280,head],size:44,maxW:420});
cBubble('the run is skipped. the warehouse stays asleep.',1050,1330,{to:[1125,head],size:44,maxW:660});
signature();
