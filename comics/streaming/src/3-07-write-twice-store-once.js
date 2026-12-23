// size: 1500x2000
// out: comics/streaming/images/3-07-write-twice-store-once.png
// kit: tools/comic-kit.js
// Reader gets: with the event_id as primary key, writing the same event again changes nothing.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
const p3tick=(x,y,k=1)=>{line(x,y,x+18*k,y+22*k,{strokeWidth:4.5});line(x+18*k,y+22*k,x+55*k,y-28*k,{strokeWidth:4.5});};
const p3cross=(x,y,r=28,c=INK)=>{line(x-r,y-r,x+r,y+r,{stroke:c,strokeWidth:4});line(x-r,y+r,x+r,y-r,{stroke:c,strokeWidth:4});};
cCaption('how do you make a repeat harmless? let the table recognise it.',150,{size:64,maxW:1150});
p3box(330,350,840,130);text('guard list',750,400,38,'middle',GREY);text('seen: evt-0002, evt-0007, evt-0010 ...',750,455,42);
const card=(x,y)=>{p3box(x,y,300,200);['evt-0069','booking_paid','1096'].forEach((l,i)=>text(l,x+150,y+60+i*55,42));};
// door, with the table behind it
rect(650,540,280,420,{strokeWidth:4});line(650,540,720,590);line(720,590,720,910);line(720,910,650,960);ell(700,760,16,16,{fill:INK,fillStyle:'solid'});
line(560,960,1420,960);
card(1070,640);p3tick(1200,590,1);
[660,700,740].forEach((y,i)=>line(975+i*8,y+40,1045+i*4,y+40,{strokeWidth:2.6}));
text('walks in',1220,900,42);
card(150,700);p3cross(525,790,32);
text('"already here"',300,650,46);
text('the second copy is stopped',300,1010,38,'middle',GREY);
text('the table',1230,1010,38,'middle',GREY);
highlight(135,1246,520,50);
const cy=frame(100,1050,1300,260,'editor');
lines(['CREATE TABLE events (event_id VARCHAR PRIMARY KEY, ...)','INSERT INTO events VALUES (...)','ON CONFLICT DO NOTHING'],140,cy+52,40,56);
p3box(140,1350,1220,90);text('after a crash and a restart: 373 rows. each event once',750,1410,44);
text('doing it twice = doing it once. the word for this is idempotent',750,1500,40,'middle',GREY);
const gy=1880,s=0.42,head=gy-790*s;
person(1230,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('crash as often as you like. it stays 373.',600,1675,{to:[1200,head-5],size:46,maxW:520});
cLabel('an',1230+70*s,gy-330*s);
signature();
