// size: 1500x2000
// out: comics/sql/images/1-04-build-and-open.png
// kit: tools/comic-kit.js
// Reader gets: the whole database is one file; you build it once from five CSV files and then open it read-only.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('DuckDB is a database in one file. an builds it, then opens it so that nothing can be changed.',110,{size:60,maxW:1300});
frame(40,310,1420,670,'terminal','homestay');
highlight(250,748,176,48);
lines(['$ source .venv/bin/activate','$ duckdb --version','v2.0.1 (Cyanoptera) 8d78114e90'],80,450,38,62);
text('$ duckdb homestay.duckdb -f data/load.sql',80,660,38,'start');
text('$ duckdb -readonly homestay.duckdb',80,780,38,'start');
text('homestay D SELECT user_id, listing_id FROM bookings WHERE id = 44;',80,880,38,'start');
lines(['five CSV files become','five tables'],990,645,38,46,'start',GREY);
line(890,648,970,640,{stroke:GREY,strokeWidth:2.4});
text('look, but do not change',900,780,38,'start',GREY);
line(760,768,880,768,{stroke:GREY,strokeWidth:2.4});
line(170,898,170,925,{stroke:GREY,strokeWidth:2.4});
text('DuckDB\u2019s prompt',80,960,38,'start',GREY);
tbl(80,1040,[200,240],56,[['user_id','listing_id'],['5','2']],'rr');
for(let i=0;i<5;i++){const x=570+i*108;rect(x,1030,90,115,{strokeWidth:2.6});text('.csv',x+45,1100,38);}
arrow([[1115,1090],[1160,1086],[1215,1090]],{stroke:BLUE,strokeWidth:4});
cyl(1250,1020,140,150);
text('homestay.duckdb',1450,1215,38,'end');
text('no answer? you forgot the ; at the end',80,1215,38,'start',GREY);
const gy=1890,s=0.46,head=gy-790*s;
person(130,gy,{s,mood:'neutral',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cLabel('tuan',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('no server, no password. one file.',480,1390,{to:[165,head],size:44,maxW:420});
cBubble('and i can\u2019t break it.',1050,1400,{to:[1340,head],size:44,maxW:360});
signature();
