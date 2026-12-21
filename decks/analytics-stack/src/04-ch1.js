// size: 2000x1125
// out: decks/analytics-stack/images/04-ch1.png
// Reader gets: chapter 1 of the book is a high-level overview of an analytics setup: four sections on slides 5-12.
text('chapter 1',90,190,104,'start');
const names=['high-level overview','of an analytics setup'];
const ts=names.map((s,i)=>text(s,90,320+i*92,72,'start'));
const g=highlight(70,320-72+10,Math.max(...names.map(s=>s.length))*72*0.5+40,names.length*92-4);svg.insertBefore(g,ts[0]);
const ys=320+(names.length-1)*92+170;
[['1.1 start here: who it\u2019s for','5'],['1.2 a simple setup for people just starting out','6-9'],['1.3 a modern analytics stack','10-11'],['1.4 our biases of a good analytics stack','12']].forEach(([s,n],i)=>{const y=ys+i*96;text(s,90,y,44,'start');text(n,1300,y,44,'end',GREY);});
const dy=330;
rect(1480,dy-70,120,140,{strokeWidth:3}); rect(1500,dy-45,80,12,{strokeWidth:2}); line(1500,dy-10,1580,dy-10,{strokeWidth:2}); line(1500,dy+15,1560,dy+15,{strokeWidth:2}); ell(1540,dy+48,18,18,{strokeWidth:2});
arrow([[1612,dy],[1640,dy-12],[1668,dy]],{strokeWidth:3});
cyl(1680,dy-80,110,160);
arrow([[1802,dy],[1830,dy-12],[1858,dy]],{strokeWidth:3});
rect(1860,dy-70,70,140,{strokeWidth:3});
[[1874,40],[1892,80],[1910,55]].forEach(([x,h])=>rect(x-5,dy+55-h,12,h,{fill:'#999',fillStyle:'hachure',hachureGap:6,strokeWidth:2}));
signature();
