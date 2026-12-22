// size: 1500x2000
// out: comics/spark/images/2-09-group-by-city.png
// kit: tools/comic-kit.js
// Reader gets: `groupBy` with `agg` summarises by key, and the same question in SQL gives the same answer.
cCaption('views by city, twice: once in python, once in SQL',150,{size:64});
rect(30,340,720,412); rect(775,340,695,412);
text('python',390,400,40,'middle',GREY); text('SQL',1122,400,40,'middle',GREY);
lines(['events.groupBy("city").agg(','    count("*").alias("views"),','    sum("seconds").alias("seconds"))'],70,490,40,66);
lines(['SELECT city,','       count(*) AS views,','       sum(seconds) AS seconds','FROM events','GROUP BY city'],815,480,40,60);
arrow([[400,765],[450,805],[540,838]]); arrow([[1150,765],[1080,805],[960,838]]);
const x=330,y=850,cw=[300,230,310],rh=76,tw=840;
highlight(x+4,y+rh+4,tw-8,rh-8);
rect(x,y,tw,rh*4); line(x,y+rh,x+tw,y+rh,{strokeWidth:2.4});
[x+300,x+530].forEach(c=>line(c,y,c,y+rh*4,{strokeWidth:1.8,stroke:GREY}));
[['city','views','seconds'],['Hanoi','3','120'],['Da Nang','2','80'],['Hoi An','1','10']].forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+52,44,'middle',i?INK:GREY);c+=cw[j];});});
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'unsure',look:1});
person(1240,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('which one is faster?',370,1285,{to:[265,head],size:46,maxW:400});
cBubble('neither. spark turns both into the same plan.',1070,1285,{to:[1235,head],size:46,maxW:600});
cLabel('linh',310,gy-200); cLabel('an',1190,gy-200,{side:'left'});
signature();
