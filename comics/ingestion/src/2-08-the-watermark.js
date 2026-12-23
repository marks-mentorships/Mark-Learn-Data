// size: 1500x2000
// out: comics/ingestion/images/2-08-the-watermark.png
// kit: tools/comic-kit.js
// Reader gets: the watermark is the newest updated_at you have loaded, and the state is that value saved for the next run.
cCaption('an marks how far the load came, like the line a high tide leaves on a wall.',150,{size:60});
// state table
text('_ingest_state',W/2,330,44);
rect(420,360,660,160); line(420,440,1080,440,{strokeWidth:2.4}); line(610,360,610,520,{strokeWidth:1.8,stroke:GREY});
text('stream',515,413,38,'middle',GREY); text('cursor_value',845,413,38,'middle',GREY);
text('bookings',515,495,38); text('2020-01-10T23:59:30Z',845,495,38);
text('the state: saved for the next run',W/2,590,44);
rect(70,660,1360,90,{strokeWidth:2.4}); text('newest = max(row["updated_at"] for row in rows)',W/2,720,42);
text('from the rows, never from your own clock. no rows? keep the old value.',W/2,815,38,'middle',GREY);
// wall
rect(80,940,620,900,{strokeWidth:3});
for(let y=1040;y<1840;y+=100){line(80,y,700,y,{strokeWidth:1.2,stroke:'#bbb'});
  for(let x=((y/100)%2>1?200:140);x<700;x+=150)line(x,y,x,Math.min(y+100,1840),{strokeWidth:1.2,stroke:'#bbb'});}
for(let i=0;i<9;i++)rect(230+(i%2)*26,1785-i*52,290,48,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});
rect(110,1130,560,170,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
highlight(128,1221,524,62);
line(60,1320,720,1320,{strokeWidth:6});
text('watermark:',390,1195,46); text('2020-01-10T23:59:30Z',390,1267,46);
const gy=1860,s=0.7,head=gy-790*s;
person(870,gy,{s,pose:'point',to:[715,1320],mood:'happy',look:-1});
cLabel('an',930,gy-260);
cBubble('tomorrow i start from this line.',1130,1080,{to:[885,head-5],size:46,maxW:420});
signature();
