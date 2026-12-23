// size: 1500x2000
// out: comics/sql/images/2-08-left-join.png
// kit: tools/comic-kit.js
// Reader gets: a LEFT JOIN keeps every row of the first table and fills the other side with NULL when nothing matches.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('linh opened two cities, but no homes there yet. a plain join would hide them. a LEFT JOIN keeps them.',150,{size:60,maxW:1250});
frame(40,360,940,350,'editor','query.sql');
lines(['SELECT c.name AS city, l.title','FROM cities AS c','LEFT JOIN listings AS l ON l.city_id = c.id',"WHERE c.region = 'North'",'ORDER BY c.id, l.id;'],70,480,38,48);
text('cities AS c',1020,470,40,'start');text('the left table:',1020,525,40,'start',GREY);text('every row stays',1020,575,40,'start',GREY);
line(1005,478,420,520,{stroke:GREY,strokeWidth:2});
highlight(60,1016,700,96);
tbl(60,740,[240,480],46,[['city','title'],['Hanoi','Old Quarter Loft'],['Hanoi','Lakeside Room'],['Hanoi','West Lake Family House'],['Hanoi','Train Street Studio'],['Hanoi','Tiny Lakehouse'],['Hai Phong','NULL'],['Sa Pa','NULL']],['l','l']);
for(let x=60;x<720;x+=44)line(x,1145,x+24,1145,{strokeWidth:2.4,roughness:0.6});
text('only the empty ones:',60,1205,40,'start',GREY);text('WHERE l.id IS NULL',60,1260,40,'start');
tbl(60,1290,[260],46,[['city'],['Hai Phong'],['Sa Pa']],['l']);
const gy=1840,s=0.52,head=gy-790*s;
person(900,gy,{s,mood:'happy',look:1}); person(1300,gy,{s,mood:'happy',look:-1});
text('linh',900,1905,44);text('an',1300,1905,44);
cBubble('are hai phong and sa pa in there?',1010,885,{to:[900,head],size:46,maxW:360});
cBubble('yes. with nothing beside them.',1230,1180,{to:[1300,head],size:46,maxW:340});
signature();
