// size: 1500x2000
// out: comics/sql/images/1-07-and-before-or.png
// kit: tools/comic-kit.js
// Reader gets: WHERE keeps the rows that pass a test, and SQL reads AND before OR, so put brackets around the OR.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('which places cost under 50 dollars, in hanoi or ho chi minh city?',130,{size:60,maxW:1200});
frame(40,270,1420,300,'editor','cheap.sql');
lines(['SELECT title, city_id, price_per_night','FROM listings','WHERE city_id = 1 OR city_id = 2 AND price_per_night < 50','ORDER BY id;'],80,390,38,50);
highlight(32,742,946,46);
tbl(40,604,[470,150,310],46,[['title','city_id','price_per_night'],['Old Quarter Loft','1','42.00'],['Lakeside Room','1','35.00'],['West Lake Family House','1','88.00'],['Train Street Studio','1','29.50'],['District 1 Studio','2','48.00'],['Backpacker Room','2','18.00'],['Tiny Lakehouse','1','24.00']],'lrr');
lines(['how SQL reads it:','city_id = 1','or'],1030,630,38,50,'start',GREY);
lines(['city_id = 2','and price < 50'],1070,780,38,50,'start',GREY);
curve([[1058,745],[1035,750],[1035,830],[1058,840]],{stroke:GREY,strokeWidth:3,roughness:0.6});
lines(['city 1 = Hanoi,','city 2 = Ho Chi Minh City'],1010,895,38,46,'start',GREY);
text('the fix:',80,1040,38,'start',GREY);
text('WHERE',80,1105,40,'start'); text('(city_id = 1 OR city_id = 2)',252,1105,40,'start'); text('AND price_per_night < 50',790,1105,40,'start');
curve([[1350,745],[1373,750],[1373,830],[1350,840]],{stroke:GREY,strokeWidth:3,roughness:0.6});
ell(498,1092,556,96,{stroke:BLUE,strokeWidth:4,roughness:0.8});
text('6 rows. the 88.00 is gone',80,1185,40,'start');
text('shorter: city_id IN (1, 2)',1430,1185,38,'end',GREY);
const gy=1890,s=0.48,head=gy-790*s;
person(130,gy,{s,mood:'unsure',look:1});
person(1370,gy,{s,mood:'neutral',look:-1});
cLabel('an',165,gy-220*s);
cLabel('tuan',1335,gy-220*s,{side:'left'});
cBubble('88 dollars? i said under 50!',460,1370,{to:[160,head],size:46,maxW:380});
cBubble('you said it about city 2 only.',1040,1370,{to:[1340,head],size:46,maxW:380});
signature();
