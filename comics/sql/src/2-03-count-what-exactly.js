// size: 1500x2000
// out: comics/sql/images/2-03-count-what-exactly.png
// kit: tools/comic-kit.js
// Reader gets: COUNT(*) counts rows, COUNT(column) skips NULL, and AVG divides only by the values that exist.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('six bookings, two without a rating. how many is that?',150,{size:62,maxW:1100});
['4','5','1','5','NULL','NULL'].forEach((r,i)=>{const x=75+i*230;rect(x,340,200,230,{strokeWidth:3});line(x,400,x+200,400,{strokeWidth:2});
  text(String(99+i),x+100,386,40);text(r,x+100,515,r==='NULL'?60:90,'middle',r==='NULL'?GREY:INK);});
text('id on top, rating below',1425,315,38,'end',GREY);
const brace=(x1,x2,y)=>{line(x1,y-30,x1,y);line(x1,y,x2,y);line(x2,y,x2,y-30);line((x1+x2)/2,y,(x1+x2)/2,y+22);};
brace(75,965,620); text('COUNT(rating) = 4   values',520,690,48);
brace(75,1425,760); text('COUNT(*) = 6   rows',750,830,48);
highlight(530,895,440,72);
text('AVG(rating)',300,950,48,'middle');text('15 / 4 = 3.75',750,950,56);
text('not 15 / 6',750,1035,46,'middle',GREY);
line(905,1000,945,1040,{stroke:GREY});line(945,1000,905,1040,{stroke:GREY});
text('COUNT(DISTINCT user_id) counts different values: each user once',750,1105,38,'middle',GREY);
const gy=1900,s=0.48,head=gy-790*s;
person(250,gy,{s,pose:'think',mood:'happy',look:1}); person(1250,gy,{s,look:-1});
text('an',400,1780,46);text('tuan',1100,1780,46);
cBubble('a missing rating is not a zero.',450,1290,{to:[265,head],size:46,maxW:400});
cBubble('so it must not pull the average down.',1050,1290,{to:[1235,head],size:46,maxW:420});
signature();
