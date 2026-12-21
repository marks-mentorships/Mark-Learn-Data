// size: 2000x1125
// out: decks/analytics-stack/images/01-cover.png
// Reader gets: raw data starts out scattered and messy, and an analytics stack turns it into one tidy pipeline ending in a chart.
const table=(x,y,cw,rh,rows,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);rect(x,y,w,rh*rows.length,{strokeWidth:2.8});
  for(let r=1;r<rows.length;r++)line(x,y+r*rh,x+w,y+r*rh,{strokeWidth:r===1?3.2:2});
  let cx=x;cw.forEach((c,i)=>{if(i)line(cx,y,cx,y+rh*rows.length,{strokeWidth:2});cx+=c;});
  rows.forEach((row,r)=>{let px=x;row.forEach((v,i)=>{text(v,px+cw[i]/2,y+r*rh+rh*0.7,size,'middle',r===0?GREY:INK);px+=cw[i];});});};
// top doodle: messy sources
cyl(330,85,190,230);text('app db',425,230,38);
rect(700,100,300,200);text('CRM',850,215,60);line(730,250,970,248,{strokeWidth:2,stroke:GREY});
table(1280,80,[190,170],60,[['city','amount'],['Hanoi','12.5'],['Hanoi','12.5'],['Hanio','8,5']]);
arrow([[1700,300],[1680,270],[1650,262]],{strokeWidth:2.4,stroke:GREY});
text('typo',1745,330,38,'middle',GREY);
// title
text('the analytics stack, drawn',1000,545,96);
text('core ideas of the analytics setup guidebook, by holistics',1000,625,46,'middle',GREY);
// bottom doodle: the tidy pipeline
highlight(770,715,340,300);
['db','crm','csv'].forEach((n,i)=>{const y=745+i*100;rect(330,y,220,70);text(n,440,y+50,42);
  arrow([[560,y+35],[680,y+(i-1)*14+25],[800,865+(i-1)*40]],{strokeWidth:2.6});});
cyl(810,740,260,250);text('warehouse',940,875,40);
arrow([[1090,865],[1180,850],[1265,865]],{stroke:BLUE,strokeWidth:3});
const cy=frame(1280,740,400,250,'browser');
line(1320,975,1640,975,{strokeWidth:2.4});
[70,115,90,150].forEach((h,i)=>rect(1345+i*75,975-h,50,h,{fill:'#999',fillStyle:'hachure',hachureGap:8,strokeWidth:2.6}));
signature();
