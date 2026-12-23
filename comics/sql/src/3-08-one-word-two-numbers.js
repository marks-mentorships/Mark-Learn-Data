// size: 1500x2000
// out: comics/sql/images/3-08-one-word-two-numbers.png
// kit: tools/comic-kit.js
// Reader gets: revenue can mean paid money or paid plus pending, so give each number its own name and show both.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('hoa counts paid money. bao counts pending money too. an puts both in one query, each with its own name.',110,{size:60,maxW:1300});
frame(40,310,1420,370,'editor','revenue.sql');
lines(["SELECT SUM(CASE WHEN status = 'paid'",'                THEN amount ELSE 0 END) AS paid_revenue,',"       SUM(CASE WHEN status IN ('paid', 'pending')",'                THEN amount ELSE 0 END) AS expected_revenue','FROM payments;'],75,432,40,54);
highlight(285,800,410,80);
tbl(230,705,[520,520],90,[['paid_revenue','expected_revenue'],['31060.65','34085.00']],'cc',58);
curve([[228,840],[120,890],[55,1150],[50,1350],[80,1500]],{strokeWidth:2.8});
curve([[1272,840],[1380,890],[1445,1150],[1450,1350],[1420,1500]],{strokeWidth:2.8});
['the company agreed: revenue means paid.','failed and refunded payments count in neither.'].forEach((t,i)=>text(t,750,930+i*46,38,'middle',GREY));
const gy=1900,s=0.5,head=gy-790*s;
person(120,gy,{s,mood:'happy',look:1});
person(750,gy,{s,mood:'neutral'});
person(1380,gy,{s,mood:'happy',look:-1});
cLabel('hoa',158,gy-220*s);
cLabel('an',788,gy-220*s);
cLabel('bao',1342,gy-220*s,{side:'left'});
cBubble('money is money when it is paid.',335,1125,{to:[140,head],size:44,maxW:370});
cBubble('mine is on its way.',1180,1125,{to:[1360,head],size:44,maxW:370});
cBubble('then yours is called expected.',750,1295,{to:[750,head],size:44,maxW:420});
signature();
