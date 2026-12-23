// size: 1500x2000
// out: comics/sql/images/3-04-name-each-step.png
// kit: tools/comic-kit.js
// Reader gets: a CTE gives a step a name with WITH, so a long query reads from top to bottom like a recipe.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('how many homes does a city have, on average? count first, then average. WITH names the first step.',120,{size:60,maxW:1300});
frame(20,350,1110,510,'editor','per_city.sql');
highlight(144,437,165,48);
lines(['WITH per_city AS (','    SELECT city_id, COUNT(*) AS listings','    FROM listings','    GROUP BY city_id',')','SELECT ROUND(AVG(listings), 2) AS avg_listings','FROM per_city;'],45,473,38,54);
const br=(y1,y2)=>[[895,y1,915,y1],[915,y1,915,y2],[915,y2,895,y2]].forEach(l=>line(...l,{strokeWidth:3}));
br(445,705); ['step 1:','per_city'].forEach((t,i)=>text(t,935,565+i*46,40,'start'));
br(720,800); ['step 2:','use it like','a table'].forEach((t,i)=>text(t,935,720+i*44,38,'start'));
text('per_city',1320,375,40);
tbl(1165,395,[155,155],46,[['city_id','listings'],['1','5'],['2','4'],['3','5'],['4','4'],['5','3'],['6','3']],'cc');
arrow([[1320,730],[1324,765],[1320,800]],{stroke:BLUE,strokeWidth:4});
tbl(1175,815,[290],54,[['avg_listings'],['4.0']],'r');
['over the 6 cities','that have homes'].forEach((t,i)=>text(t,1320,975+i*46,38,'middle',GREY));
text('AVG(COUNT(*)) is an error: one step at a time',45,940,40,'start',GREY);
text('the name is gone after the ;',45,1000,40,'start',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cLabel('an',178,gy-220*s);
cLabel('tuan',1322,gy-220*s,{side:'left'});
cBubble('it reads like a recipe.',400,1330,{to:[165,head],size:46,maxW:420});
cBubble('and you can look at each step alone.',1090,1330,{to:[1335,head],size:46,maxW:420});
signature();
