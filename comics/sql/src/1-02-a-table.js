// size: 1500x2000
// out: comics/sql/images/1-02-a-table.png
// kit: tools/comic-kit.js
// Reader gets: a database keeps data in tables; one row is one thing, one column is one fact about every thing, and one cell holds one value.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('an\u2019s last query ran without an error. linh does the sum, and the number is wrong. so: back to the start.',130,{size:60,maxW:1300});
text('users',330,570,46,'start');
highlight(322,760,936,80);
tbl(330,600,[140,340,440],80,[['id','name','home_city'],['4','Daniel Kim','London'],['5','Emma Wilson','Hanoi'],['6','Farid Hassan','Ho Chi Minh City']],'rll',46);
text('a column: the city of every user',960,470,42);
line(1030,490,1030,590,{strokeWidth:2.6});
line(330,800,200,960,{strokeWidth:2.6});
text('a row: one user',60,1010,42,'start');
line(1000,720,1310,720,{strokeWidth:2.6});line(1310,720,1310,960,{strokeWidth:2.6});
text('a cell: one value',1420,1010,42,'end');
text('a small part of the table: 3 of its 40 rows,',750,1090,40,'middle',GREY);
text('3 of its 7 columns',750,1142,40,'middle',GREY);
const gy=1890,s=0.48,head=gy-790*s;
person(130,gy,{s,mood:'unsure',look:1});
person(1370,gy,{s,pose:'think',mood:'unsure',look:-1});
cLabel('linh',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('40 users, 8 live in hanoi. so why does it say 24 outside?',500,1340,{to:[160,head],size:44,maxW:460});
cBubble('it ran without any error.',1090,1360,{to:[1340,head],size:44,maxW:360});
signature();
