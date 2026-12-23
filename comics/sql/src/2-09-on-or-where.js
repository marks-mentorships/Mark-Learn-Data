// size: 1500x2000
// out: comics/sql/images/2-09-on-or-where.png
// kit: tools/comic-kit.js
// Reader gets: after a LEFT JOIN, a condition on the right table belongs in ON; in WHERE it removes the rows you wanted to keep.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('every city, with its places above 90 dollars. one line moves, and six cities vanish.',150,{size:62,maxW:1250});
text('ON l.city_id = c.id',40,380,38,'start');text('  AND l.price_per_night > 90',40,428,38,'start');
text('8 cities',760,380,40,'end',GREY);
tbl(40,450,[320,400],46,[['city','title'],['Hanoi','NULL'],['Ho Chi Minh City','NULL'],['Da Nang','My Khe Villa'],['Da Nang','Han River Penthouse'],['Hoi An','NULL'],['Hue','Garden Villa Hue'],['Da Lat','NULL'],['Hai Phong','NULL'],['Sa Pa','NULL']],['l','l']);
text('ON l.city_id = c.id',40,990,38,'start');
highlight(34,1004,132,48);
text('WHERE l.price_per_night > 90',40,1038,38,'start');
text('only 2 cities',760,990,40,'end',GREY);
tbl(40,1060,[320,400],46,[['city','title'],['Da Nang','My Khe Villa'],['Da Nang','Han River Penthouse'],['Hue','Garden Villa Hue']],['l','l']);
text('NULL > 90 is not true,',1120,400,42,'middle',GREY);text('so WHERE drops the row',1120,455,42,'middle',GREY);
const gy=1830,s=0.65,head=gy-790*s;
person(900,gy,{s,mood:'unsure',look:1}); person(1300,gy,{s,look:-1});
text('an',900,1895,46);text('tuan',1310,1895,46);
cBubble('hanoi is gone? i only moved one line.',1030,700,{to:[895,head],size:46,maxW:380});
cBubble('ON picks the matches. WHERE throws rows away.',1250,1070,{to:[1300,head],size:44,maxW:340});
signature();
