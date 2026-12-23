// size: 1500x2000
// out: comics/streaming/images/3-02-topic-to-table.png
// kit: tools/comic-kit.js
// Reader gets: a sink writes a batch of messages into a raw table in one transaction, and keeps each message's address in the row.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
cCaption('an writes a loader. it takes 100 messages at a time and writes them together.',150,{size:60,maxW:1300});
for(let i=0;i<6;i++){p3box(100+i*72,450,72,80);text(String(i),136+i*72,575,38);}
text('the log',316,420,40,'middle',GREY);
arrow([[550,490],[600,482],[650,490]]);
p3box(670,420,480,140);text('100 messages,',910,480,46);text('one transaction',910,535,46);
arrow([[1165,490],[1270,540],[1290,665]]);
const xs=[80,310,540,760,1100,1420];
highlight(766,712,648,285);
text('raw_events',80,675,48,'start');
rect(80,700,1340,310);line(80,770,1420,770,{strokeWidth:2.6});
xs.slice(1,5).forEach(x=>line(x,700,x,1010,{strokeWidth:2}));
['event_id','booking_id','amount','kafka_partition','kafka_offset'].forEach((h,i)=>text(h,(xs[i]+xs[i+1])/2,750,38));
[['evt-0002','1105','3600000','0','0'],['evt-0007','1110','1050000','0','1'],['evt-0010','1028','800000','0','2'],['...','...','...','...','...']]
  .forEach((r,j)=>r.forEach((v,i)=>text(v,(xs[i]+xs[i+1])/2,822+j*55,40)));
text('the address in the topic:',1100,1065,38,'middle',GREY);
text('find the original, spot a missing row',1060,1112,38,'middle',GREY);
const cy=frame(80,1140,1340,280,'editor','load.py');
lines(['con.execute("BEGIN")','con.executemany("INSERT INTO raw_events VALUES (...)", rows)','con.execute("COMMIT")'],115,cy+68,40,60);
const gy=1880,s=0.5,head=gy-790*s;
person(230,gy,{s,pose:'rest',mood:'happy',look:1});
cBubble('every row knows where it came from.',760,1572,{to:[260,head-5],size:46,maxW:520});
cLabel('an',230+70*s,gy-330*s);
text('one transaction per row is slower',940,1750,40,'middle',GREY);
text('raw_events: 392 rows, exactly what arrived',940,1820,40,'middle',GREY);
signature();
