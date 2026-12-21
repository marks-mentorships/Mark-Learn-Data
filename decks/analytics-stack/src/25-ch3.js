// size: 2000x1125
// out: decks/analytics-stack/images/25-ch3.png
// Reader gets: chapter 3 of the book is data modeling for analytics: three sections on slides 24-36.
text('chapter 3',90,190,104,'start');
const names=['data modeling for analytics'];
const ts=names.map((s,i)=>text(s,90,320+i*92,72,'start'));
const g=highlight(70,320-72+10,Math.max(...names.map(s=>s.length))*72*0.5+40,names.length*92-4);svg.insertBefore(g,ts[0]);
const ys=320+(names.length-1)*92+170;
[['3.1 data modeling layer & concepts','26-29'],['3.2 Kimball\u2019s dimensional data modeling','30-35'],['3.3 modeling example: a real-world use case','36']].forEach(([s,n],i)=>{const y=ys+i*96;text(s,90,y,44,'start');text(n,1300,y,44,'end',GREY);});
const cx=1700,cy=330;
[[-150,-130],[150,-130],[-150,130],[150,130]].forEach(([dx,dy])=>{line(cx,cy,cx+dx*0.62,cy+dy*0.62,{strokeWidth:2.6});rect(cx+dx-55,cy+dy-45,110,90,{strokeWidth:3});});
rect(cx-85,cy-60,170,120,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});
[-25,5,35].forEach(y=>line(cx-60,cy+y,cx+60,cy+y,{strokeWidth:2,stroke:GREY}));
signature();
