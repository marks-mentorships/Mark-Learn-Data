// size: 1500x2000
// out: comics/sql/images/2-07-inner-join.png
// kit: tools/comic-kit.js
// Reader gets: a join puts two rows side by side when the key matches, and an inner join keeps only the rows that match.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('booking 44 knows its guest only by number. a join follows the number to the name.',150,{size:58,maxW:1360});
const card=(x,title,rows)=>{rect(x,330,340,300,{strokeWidth:3});line(x,400,x+340,400,{strokeWidth:2.4});text(title,x+170,382,44);
  rows.forEach(([v,i])=>text(v,x+170,400+60*i-8,42));};
card(70,'bookings',[['id 44',1],['user_id 5',2],['listing_id 2',3]]);
card(580,'users',[['id 5',2],['Emma Wilson',3]]);
card(1090,'listings',[['id 2',3],['Lakeside Room',2]]);
line(342,498,700,498,{strokeWidth:3});
curve([[240,590],[250,665],[500,690],[1000,690],[1250,660],[1260,586]],{strokeWidth:3});
frame(40,730,930,350,'editor','query.sql');
lines(['SELECT b.id, u.name AS guest, l.title','FROM bookings AS b','JOIN users AS u ON u.id = b.user_id','JOIN listings AS l ON l.id = b.listing_id','WHERE b.id = 44;'],70,850,38,48);
text('AS b',1030,850,42,'start');text('a short name',1030,898,40,'start',GREY);text('for the table',1030,940,40,'start',GREY);
line(1015,878,465,884,{stroke:GREY,strokeWidth:2});
text('ON',1030,1005,42,'start');text('which rows',1030,1048,40,'start',GREY);text('belong together',1030,1090,40,'start',GREY);
line(1015,990,720,954,{stroke:GREY,strokeWidth:2});
highlight(90,1172,800,58);
tbl(90,1115,[140,320,340],58,[['id','guest','title'],['44','Emma Wilson','Lakeside Room']],['r','l','l'],42);
text('no match, no row.',1180,1150,40,'middle',GREY);text('that is an INNER JOIN',1180,1200,40,'middle',GREY);
const gy=1895,s=0.43,head=gy-790*s;
person(230,gy,{s,pose:'point',mood:'happy',look:1,to:[330,gy-820*s]}); person(1240,gy,{s,mood:'happy',look:-1});
text('an',370,1820,44);text('tuan',1100,1820,44);
cBubble('so user 5 is Emma Wilson.',430,1365,{to:[245,head],size:44,maxW:480});
cBubble('join the foreign key to the id it points at.',1060,1365,{to:[1225,head],size:44,maxW:540});
signature();
