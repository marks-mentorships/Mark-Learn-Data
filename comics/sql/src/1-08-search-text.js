// size: 1500x2000
// out: comics/sql/images/1-08-search-text.png
// kit: tools/comic-kit.js
// Reader gets: LIKE matches text against a pattern and cares about capitals, so compare in lower case to miss nothing.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('hoa wants every place with a lake in its name. % stands for any text, or none.',140,{size:60,maxW:1200});
text('SELECT id, title FROM listings',60,350,40,'start',GREY);
frame(40,390,700,220,'editor','first try');
text("WHERE title LIKE '%Lake%'",80,540,40,'start');
tbl(800,390,[110,500],54,[['id','title'],['2','Lakeside Room'],['3','West Lake Family House'],['22','Tiny Lakehouse']],'rl');
const g={stroke:GREY,strokeWidth:2.4};
line(415,555,340,650,g);text('anything before',360,690,38,'end',GREY);
line(525,555,580,650,g);text('anything after',460,690,38,'start',GREY);
frame(40,780,700,220,'editor','any case');
ell(326,918,236,72,{stroke:BLUE,strokeWidth:4,roughness:0.8});
text("WHERE lower(title) LIKE '%lake%'",80,930,40,'start');
highlight(792,942,626,54);
tbl(800,780,[110,500],54,[['id','title'],['2','Lakeside Room'],['3','West Lake Family House'],['16','Quiet lake Cabin'],['22','Tiny Lakehouse']],'rl');
line(326,956,326,1040,g);text('make it all lower case first',80,1080,38,'start',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});
person(1350,gy,{s,mood:'happy',look:-1});
cLabel('hoa',190,gy-220*s);
cLabel('an',1310,gy-220*s,{side:'left'});
cBubble('you missed the cabin in da lat.',480,1280,{to:[180,head],size:46,maxW:400});
cBubble('small l. LIKE cares about capitals.',1020,1280,{to:[1320,head],size:46,maxW:400});
signature();
