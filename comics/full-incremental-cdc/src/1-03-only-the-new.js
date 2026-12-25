// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-03-only-the-new.png
// kit: tools/comic-kit.js
// Reader gets: an incremental load asks only for rows with an updated_at after the last load. Here only 2 rows travel.
// a short list on torn paper
const slip=(x,y,w,h)=>{const n=Math.round(w/40),p=[[x,y],[x+w,y],[x+w,y+h]];for(let i=1;i<n;i++)p.push([x+w-i*w/n,y+h-(i%2?22:0)]);p.push([x,y+h]);
  add(rc.polygon(p,O({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:0.9})));};
cCaption('an incremental load asks: what is newer than last night?',140,{size:64,maxW:1100});
const c=frame(60,300,1040,265,'editor','bookings, in the app');
lines(['SELECT * FROM bookings',"WHERE updated_at > '2020-01-08 00:00';"],110,c+75,46,74);
// the table of the app, cut at midnight
rect(60,640,930,640,{strokeWidth:3.2});
text('id',100,705,42,'start',GREY);text('state',210,705,42,'start',GREY);text('updated_at',560,705,42,'start',GREY);line(60,730,990,730,{strokeWidth:2.4});
for(let i=0;i<42;i++)line(100,760+i*6.6,950,760+i*6.6,{strokeWidth:1.5,stroke:GREY,roughness:0.6});
text('older: 42 rows',525,1080,42,'middle',GREY);
line(35,1112,1030,1112,{strokeWidth:5});
highlight(75,1130,900,136);
[['44','checked_out','2020-01-08 21:00'],['45','pending','2020-01-08 17:47']].forEach((r,i)=>[100,210,560].forEach((x,k)=>text(r[k],x,1184+i*64,46,'start')));
text('last night, 00:00',1050,1126,42,'start');
// the short list
arrow([[400,1292],[405,1325],[400,1362]],{strokeWidth:3.4});
slip(120,1380,560,320);
text('to the warehouse:',160,1447,42,'start',GREY);
[['44','checked_out'],['45','pending']].forEach(([a,b],i)=>{text(a,170,1533+i*76,54,'start');text(b,280,1533+i*76,54,'start');});
text('only 2 rows travel.',400,1782,50);
text('the new 44 replaces the old one.',400,1850,42);
const gy=1800,s=0.66,head=gy-790*s;
person(1290,gy,{s,mood:'neutral',look:-1});
cBubble('good. but the app must set updated_at on every change.',985,1560,{to:[1232,head+90],size:46,maxW:380});
text('an',1290,gy+58,46);
signature();
