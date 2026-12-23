// size: 1500x2000
// out: comics/sql/images/3-02-a-query-in-a-query.png
// kit: tools/comic-kit.js
// Reader gets: a subquery in brackets runs as part of the bigger query and hands it a value, so you never type a number that can change.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('which place costs the most? first find the highest price. then find who has it.',120,{size:60,maxW:1300});
text('step 1',40,330,44,'start');
rect(30,350,900,225,{strokeWidth:2.6});
text('SELECT MAX(price_per_night) FROM listings;',55,410,38,'start');
tbl(55,445,[430],56,[['max(price_per_night)'],['210.00']],'r');
['the price changes?','the query still','works. a typed','210 would not.'].forEach((t,i)=>text(t,980,400+i*50,40,'start',GREY));
text('both steps in one',40,640,44,'start');
frame(30,660,1100,320,'editor','top_price.sql');
const q='      (SELECT MAX(price_per_night) FROM listings);';
highlight(148,900,878,56);
lines(['SELECT title, price_per_night','FROM listings','WHERE price_per_night =',q],60,778,40,54);
arrow([[490,530],[800,590],[870,760],[760,890]],{stroke:BLUE,strokeWidth:4});
text('a subquery: a query inside a query',200,1025,40,'start',GREY);
line(170,955,230,985,{strokeWidth:2.4});
tbl(350,1050,[470,330],54,[['title','price_per_night'],['Han River Penthouse','210.00']],'lr');
const gy=1900,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cLabel('linh',178,gy-220*s);
cLabel('an',1322,gy-220*s,{side:'left'});
cBubble('and if we open a palace tomorrow?',400,1305,{to:[165,head],size:44,maxW:540});
cBubble('then the same query finds the palace.',1100,1305,{to:[1335,head],size:44,maxW:540});
signature();
