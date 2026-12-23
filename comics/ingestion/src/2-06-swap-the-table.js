// size: 1500x2000
// out: comics/ingestion/images/2-06-swap-the-table.png
// kit: tools/comic-kit.js
// Reader gets: fill a new table beside the old one and swap the names at the end, so nobody ever sees a half-full table.
cCaption('even a full load can hurt, if you empty the table first.',140,{size:60});
const card=(x,y,w,h,name,fill)=>{text(name,x+w/2,y-16,40);rect(x,y,w,h,{strokeWidth:3});
  for(let i=1;i<=3;i++){const ry=y+i*h/4;if(i<=fill)line(x+25,ry,x+w-25,ry,{strokeWidth:2,stroke:GREY});}};
text('1 fill',80,330,56,'start');
card(330,370,440,160,'raw_bookings_new',1); arrow([[550,590],[550,505]],{strokeWidth:2.8});
card(900,370,440,160,'raw_bookings',3); text('untouched',1120,575,38,'middle',GREY);
text('2 swap',80,625,56,'start');
highlight(780,861,515,56);
frame(80,655,1340,330,'editor','swap');
['BEGIN;','DROP TABLE IF EXISTS raw_bookings;','ALTER TABLE raw_bookings_new RENAME TO raw_bookings;','COMMIT;'].forEach((l,i)=>text(l,120,785+i*58,40,'start'));
text('3 done',80,1070,56,'start');
card(400,1050,380,120,'raw_bookings',0); text('540 rows',590,1125,48);
lines(['it fails in step 1?','yesterday\u2019s table is still there.'],820,1045,38,48,'start',GREY);
const gy=1890,s=0.44,head=gy-790*s;
person(240,gy,{s,mood:'happy',look:1});
person(1260,gy,{s,mood:'happy',look:-1});
cLabel('linh',205,gy-150,{side:'left'}); cLabel('an',1295,gy-150);
cBubble('my chart never went blank.',410,1320,{to:[250,head],size:44,maxW:380});
cBubble('the new table waits backstage until it is full.',1070,1290,{to:[1250,head],size:44,maxW:440});
signature();
