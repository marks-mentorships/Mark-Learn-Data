// size: 1500x2000
// out: comics/sql/images/2-04-group-by.png
// kit: tools/comic-kit.js
// Reader gets: GROUP BY makes one pile of rows per value, and each pile becomes one row of the result.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('GROUP BY sorts the rows into piles. each pile becomes one row.',150,{size:62,maxW:1200});
frame(60,320,900,370,'editor','query.sql');
lines(['SELECT city_id, COUNT(*) AS listings','FROM listings','GROUP BY city_id','ORDER BY city_id;'],100,455,42,56);
const house=(x,y)=>{rect(x-55,y,110,40,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});line(x-12,y+22,x,y+10,{strokeWidth:2});line(x,y+10,x+12,y+22,{strokeWidth:2});rect(x-9,y+21,18,13,{strokeWidth:1.8});};
[5,4,5,4,3,3].forEach((n,i)=>{const x=180+i*228;for(let k=0;k<n;k++)house(x,940-k*46);text('city '+(i+1),x,1035,42);});
tbl(130,1090,[190,200],52,[['city_id','listings'],['1','5'],['2','4'],['3','5'],['4','4'],['5','3'],['6','3']],['r','r']);
arrow([[115,975],[55,1070],[60,1150],[122,1168]],{stroke:BLUE,strokeWidth:4});
highlight(590,1100,850,150);
rect(570,1085,890,180,{strokeWidth:3});
text('every column in SELECT is in GROUP BY,',1015,1155,42);text('or inside an aggregate.',1015,1220,42);
text('add title to the SELECT?',1015,1325,40,'middle',GREY);text('error: a pile has many titles',1015,1375,40,'middle',GREY);
const gy=1900,s=0.52,head=gy-790*s;
person(1200,gy,{s,pose:'point',mood:'happy',look:-1,to:[1330,1500]});
text('an',1330,1790,44);
cBubble('24 listings, 6 piles, 6 rows.',760,1570,{to:[1150,head+10],size:48,maxW:420});
signature();
