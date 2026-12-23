// size: 1500x2000
// out: comics/sql/images/2-05-two-gates.png
// kit: tools/comic-kit.js
// Reader gets: WHERE filters rows before they are grouped, and HAVING filters the groups after.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('there are two gates. WHERE stops rows. HAVING stops groups.',150,{size:62,maxW:1100});
const card=(x,y,id,g)=>{rect(x,y,156,104,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});text(id,x+78,y+45,40);text(String(g),x+78,y+90,38,'middle',GREY);};
const cross=(x,y)=>{line(x-24,y-24,x+24,y+24,{strokeWidth:4});line(x+24,y-24,x-24,y+24,{strokeWidth:4});};
highlight(790,372,450,62);
text('WHERE guests >= 2',290,415,40); text('HAVING COUNT(*) >= 2',1015,415,40);
[290,1010].forEach(x=>{line(x-9,450,x-9,1000,{strokeWidth:4});line(x+9,450,x+9,1000,{strokeWidth:4});});
[['206',520],['211',690],['213',860]].forEach(([id,y])=>{card(100,y,id,1);cross(56,y+52);});
text('stopped',178,1010,40,'middle',GREY);
[['completed: 4',490,[['205',2],['207',3],['208',3],['212',4]]],['confirmed: 2',665,[['209',4],['210',2]]],['cancelled: 1',840,[['214',2]]]].forEach(([t,y,cs])=>{
  text(t,322,y+20,40,'start');cs.forEach(([id,g],i)=>card(320+i*162,y+38,id,g));});
arrow([[490,930],[700,930],[975,930]]); cross(740,930); text('stopped',850,910,40,'middle',GREY);
arrow([[985,580],[1025,605],[1062,648]]); arrow([[650,757],[880,748],[1062,708]]);
tbl(1070,570,[215,185],56,[['status','bookings'],['completed','4'],['confirmed','2']],['l','r']);
text('card: id on top, guests below',750,1028,38,'middle',GREY);
text('the order SQL works in:',750,1092,38,'middle',GREY);
let px=66;[['FROM',107],['WHERE',128],['GROUP BY',186],['HAVING',125],['SELECT',146],['ORDER BY',188],['LIMIT',91]].forEach(([w,wd],i)=>{
  text(w,px+wd/2,1150,38,'middle',GREY);px+=wd;if(i<6){arrow([[px+10,1138],[px+32,1137],[px+54,1137]],{stroke:GREY,strokeWidth:2.4});px+=66;}});
const gy=1900,s=0.48,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1}); person(1240,gy,{s,look:-1});
text('an',370,1810,44);text('tuan',1100,1810,44);
cBubble('WHERE can\u2019t count. the piles don\u2019t exist yet.',400,1325,{to:[245,head],size:44,maxW:510});
cBubble('right. first the rows, then the piles.',1110,1325,{to:[1225,head],size:44,maxW:510});
signature();
