// size: 1500x2000
// out: comics/sql/images/2-10-linh-gets-an-answer.png
// kit: tools/comic-kit.js
// Reader gets: count the id of the right table, not the rows, and cities with nothing show an honest zero.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('completed bookings per city, zeros included. linh has a first answer.',140,{size:62,maxW:1200});
frame(40,300,960,450,'editor','query.sql');
lines(['SELECT c.name AS city, COUNT(b.id) AS bookings','FROM cities AS c','LEFT JOIN listings AS l ON l.city_id = c.id','LEFT JOIN bookings AS b',"  ON b.listing_id = l.id AND b.status = 'completed'",'GROUP BY c.name','ORDER BY bookings DESC, city;'],65,420,38,48);
highlight(60,825,640,46);
tbl(60,780,[420,230],46,[['city','bookings'],['Hanoi','39'],['Da Nang','36'],['Da Lat','30'],['Ho Chi Minh City','30'],['Hoi An','29'],['Hue','19'],['Hai Phong','0'],['Sa Pa','0']],['l','r']);
ell(682,1150,70,100,{stroke:BLUE,strokeWidth:4});
rect(790,1000,660,190,{stroke:GREY,strokeWidth:2.6});
text('with COUNT(*) they would show 1:',1120,1070,40,'middle',GREY);text('the empty city still has one row.',1120,1130,40,'middle',GREY);
line(790,1140,730,1148,{stroke:GREY,strokeWidth:2.4});
const gy=1895,s=0.45,head=gy-790*s;
person(250,gy,{s,pose:'wave',mood:'happy',look:1}); person(1240,gy,{s,mood:'happy',look:-1});
text('linh',390,1810,44);text('an',1110,1810,44);
cBubble('so hanoi is doing best!',340,1335,{to:[265,head],size:46,maxW:360});
cBubble('it has the most completed bookings. that\u2019s all i know.',1030,1335,{to:[1225,head],size:44,maxW:645});
signature();
