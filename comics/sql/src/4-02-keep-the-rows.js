// size: 1500x2000
// out: comics/sql/images/4-02-keep-the-rows.png
// kit: tools/comic-kit.js
// Reader gets: GROUP BY folds rows into one per group, while a window function with OVER keeps every row and writes the group's number beside it.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('is this place expensive for its city?\nGROUP BY loses the places. OVER keeps them.',130,{size:60,maxW:1420});
tbl(190,280,[170,200],50,[['city_id','city_avg'],['5','62.0'],['6','47.33']],'cr');
text('GROUP BY: 6 rows become 2',620,330,42,'start');
text('city 5 = Hue, city 6 = Da Lat',620,405,38,'start',GREY);
text('ROUND(AVG(price_per_night)',190,540,40,'start');
text('      OVER (PARTITION BY city_id), 2) AS city_avg',190,595,40,'start');
const g={stroke:GREY,strokeWidth:2.6};
line(422,615,808,615,g);line(615,618,615,645,g);
text('start again for each city',615,685,38,'middle',GREY);
text('OVER: 6 rows stay 6',190,765,42,'start');
const x=190,y=790,rh=52,cw=[430,170,310,210];
highlight(x+cw[0]+cw[1]+cw[2]+6,y+4,cw[3]-12,rh*7-8);
tbl(x,y,cw,rh,[['title','city_id','price_per_night','city_avg'],
  ['Citadel Guesthouse','5','33.00','62.0'],['Perfume River House','5','58.00','62.0'],['Garden Villa Hue','5','95.00','62.0'],
  ['Quiet lake Cabin','6','47.00','47.33'],['Pine Hill Cottage','6','64.00','47.33'],['Flower Garden Room','6','31.00','47.33']],'lcrr');
line(x,y+rh*4,x+1120,y+rh*4,{strokeWidth:2.6});
const gy=1890,s=0.54,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cLabel('linh',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('is the Garden Villa Hue expensive for hue?',550,1400,{to:[165,head],size:46,maxW:450});
cBubble('95, and the average there is 62. yes.',950,1690,{to:[1330,head],size:46,maxW:430});
signature();
