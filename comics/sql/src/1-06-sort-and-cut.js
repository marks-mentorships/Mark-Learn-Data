// size: 1500x2000
// out: comics/sql/images/1-06-sort-and-cut.png
// kit: tools/comic-kit.js
// Reader gets: a table has no order of its own; ORDER BY sorts, a second column breaks ties, and LIMIT cuts after the sorting.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('linh wants the five most expensive places. two places cost the same. who is number five?',140,{size:60,maxW:1420});
frame(40,270,1420,490,'editor','expensive.sql');
highlight(678,536,62,48);
lines(['SELECT id, title, price_per_night','FROM listings'],80,400,38,66);
text('ORDER BY price_per_night DESC, id',80,570,38,'start');
text('LIMIT 5;',80,715,38,'start');
const g={stroke:GREY,strokeWidth:2.4};
text('high to low',820,480,38,'start',GREY);line(600,535,800,475,g);
line(690,588,760,625,g);text('equal price? the smaller id goes first',560,665,38,'start',GREY);
line(260,702,330,702,g);text('cut last',350,715,38,'start',GREY);
tbl(240,780,[110,480,330],50,[['id','title','price_per_night'],['23','Han River Penthouse','210.00'],['12','My Khe Villa','145.00'],['21','Garden Villa Hue','95.00'],['3','West Lake Family House','88.00'],['6','Riverside Apartment','75.00']],'rlr');
line(200,1100,1200,1100,{strokeWidth:2.6,strokeLineDash:[18,16]});
[['7',332,'end'],['Rooftop Flat',368,'start'],['75.00',1142,'end']].forEach(([v,x,a])=>text(v,x,1155,38,a,GREY));
ell(1090,1108,190,150,{stroke:BLUE,strokeWidth:4});
const gy=1890,s=0.48,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,pose:'think',mood:'neutral',look:-1});
cLabel('linh',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('without the id, either one could come fifth.',1010,1360,{to:[1340,head],size:44,maxW:440});
cBubble('then settle it. same list every time.',480,1440,{to:[160,head],size:44,maxW:400});
signature();
