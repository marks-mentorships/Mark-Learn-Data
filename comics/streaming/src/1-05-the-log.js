// size: 1500x2000
// out: comics/streaming/images/1-05-the-log.png
// kit: tools/comic-kit.js
// Reader gets: a topic is split into partitions, each partition is a log, and an offset is a message's place in it.
cCaption('a topic is a log. new messages go at the end, and nothing in the middle changes.',140,{size:62});
text('the topic bookings',70,390,48,'start');
const bx=265,bw=180,bh=110;
const rows=[['evt-0002','evt-0004','evt-0006','evt-0010','130'],['evt-0003','evt-0005','evt-0007','evt-0011','130'],['evt-0001','evt-0005','evt-0009','evt-0012','129']];
highlight(bx+3*bw+5,445,bw-10,bh-10);
rows.forEach((r,i)=>{const y=440+i*190;
  text('partition '+i,45,y+68,40,'start');
  r.slice(0,4).forEach((v,j)=>{rect(bx+j*bw,y,bw,bh,{strokeWidth:2.8});text(v,bx+j*bw+bw/2,y+68,38);text(String(j),bx+j*bw+bw/2,y+bh+42,38,'middle',GREY);});
  text('...',bx+4*bw+32,y+68,48);
  rect(bx+4*bw+68,y,100,bh,{strokeWidth:2.8});text(r[4],bx+4*bw+118,y+bh+42,38,'middle',GREY);});
const nx=bx+4*bw+200;
rect(nx,440,100,bh,{strokeWidth:2.6,strokeLineDash:[12,12],disableMultiStroke:true});
lines(['next message:','offset 131 =','the high watermark'],1440,290,38,48,'end');
arrow([[1330,400],[1310,420],[1275,428],[1248,437]],{stroke:BLUE,strokeWidth:3.4});
const ty=frame(70,1010,880,380,'terminal');
text('$ ./rpk topic describe bookings -p',100,ty+65,40,'start');
[['PARTITION','HIGH-WATERMARK'],['0','131'],['1','131'],['2','130']].forEach((r,i)=>{const y=ty+130+i*52;
  text(r[0],100,y,40,'start');text(r[1],400,y,40,'start');text('...',780,y,40,'start',GREY);});
text('131 + 131 + 130 =',990,1200,40,'start',GREY);text('392 messages',990,1255,40,'start',GREY);
const gy=1900,s=0.52,head=gy-790*s;
person(1200,gy,{s,pose:'point',mood:'happy',look:-1,to:[1310,1410]});
cLabel('tuan',1240,gy-200);
cBubble('every message has an address: topic, partition, offset.',580,1590,{to:[1160,head+25],size:48,maxW:600});
signature();
