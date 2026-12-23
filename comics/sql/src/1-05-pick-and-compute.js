// size: 1500x2000
// out: comics/sql/images/1-05-pick-and-compute.png
// kit: tools/comic-kit.js
// Reader gets: SELECT names the columns you want, FROM names the table, and AS names a column you compute.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('you say which columns you want. the database works out how to get them.',140,{size:60,maxW:1250});
frame(40,270,1420,500,'editor','week.sql');
lines(['SELECT title, price_per_night,'],80,405,38);
text('       price_per_night * 7 AS week_price',80,500,38,'start');
text('FROM listings',80,665,38,'start');
text('LIMIT 3;',80,735,38,'start');
const g={stroke:GREY,strokeWidth:2.4};
line(660,392,860,392,g);text('give me these columns',880,405,38,'start',GREY);
line(330,515,330,545,g);text('computed. the table does not change',80,580,38,'start',GREY);
line(900,488,960,488,g);text('the new column\u2019s name',980,500,38,'start',GREY);
line(360,652,860,652,g);text('from this table',880,665,38,'start',GREY);
line(260,722,860,722,g);text('only 3 rows',880,735,38,'start',GREY);
highlight(1034,812,232,200);
tbl(230,812,[480,320,240],50,[['title','price_per_night','week_price'],['Old Quarter Loft','42.00','294.00'],['Lakeside Room','35.00','245.00'],['West Lake Family House','88.00','616.00']],'lrr');
rect(40,1038,1420,175,{stroke:GREY,strokeWidth:2.4});
text('the trap: forget a comma',80,1085,38,'start',GREY);
text('SELECT title price_per_night',80,1137,40,'start');
text('it runs! you get the titles, under the name price_per_night.',80,1189,38,'start');
const gy=1890,s=0.48,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,pose:'point',mood:'happy',look:-1,to:[1240,1590]});
cLabel('linh',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('what does a week cost?',460,1378,{to:[160,head],size:46,maxW:380});
cBubble('294 dollars in the Old Quarter Loft.',1040,1390,{to:[1340,head],size:44,maxW:420});
signature();
