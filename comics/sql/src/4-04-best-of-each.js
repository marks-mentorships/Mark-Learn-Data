// size: 1500x2000
// out: comics/sql/images/4-04-best-of-each.png
// kit: tools/comic-kit.js
// Reader gets: to pick the first of each group, number the rows inside each group, then keep number 1 in a second step.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('hoa asks for the cheapest place in each city. number them, then keep number 1.',130,{size:60,maxW:1300});
frame(40,260,1420,580,'editor','cheapest.sql');
const sql=['WITH numbered AS (','    SELECT city_id, title, price_per_night,','           ROW_NUMBER() OVER (PARTITION BY city_id','               ORDER BY price_per_night, id) AS n','    FROM listings',')','SELECT city_id, title, price_per_night','FROM numbered','WHERE n = 1','ORDER BY city_id;'];
const ly=i=>382+i*48;
highlight(70,ly(8)-36,244,48);
lines(sql,80,382,38,48);
const g={stroke:GREY,strokeWidth:2.6};
const br=(y1,y2)=>{line(1070,y1,1090,y1,g);line(1090,y1,1090,y2,g);line(1070,y2,1090,y2,g);};
br(ly(0)-32,ly(5)+8);br(ly(6)-32,ly(9)+8);
lines(['step 1: number','them, per city'],1112,ly(2),38,48,'start',GREY);
lines(['step 2: keep n = 1'],1108,ly(7)+14,38,48,'start',GREY);
const y=875;
tbl(40,y,[170,420,330],50,[['city_id','title','price_per_night'],['1','Tiny Lakehouse','24.00'],['2','Backpacker Room','18.00'],['3','Surf Shack','26.00'],['4','An Bang Tent','12.00'],['5','Citadel Guesthouse','33.00'],['6','Flower Garden Room','31.00']],'clr');
lines(cWrap('WHERE cannot see a window function, so it needs a second step',470,38),990,y+40,38,46,'start',GREY);
lines(cWrap('in DuckDB, Snowflake and BigQuery, QUALIFY does it in one step',470,38),990,y+220,38,46,'start',GREY);
const gy=1890,s=0.52,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cLabel('hoa',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('one cheap place per city, please.',540,1440,{to:[165,head],size:46,maxW:420});
cBubble('for the top three i change one line.',890,1710,{to:[1330,head],size:46,maxW:520});
signature();
