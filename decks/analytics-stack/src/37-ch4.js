// size: 2000x1125
// out: decks/analytics-stack/images/37-ch4.png
// Reader gets: chapter 4 of the book is using data: three sections on slides 37-43.
text('chapter 4',90,190,104,'start');
const names=['using data'];
const ts=names.map((s,i)=>text(s,90,320+i*92,72,'start'));
const g=highlight(70,320-72+10,Math.max(...names.map(s=>s.length))*72*0.5+40,names.length*92-4);svg.insertBefore(g,ts[0]);
const ys=320+(names.length-1)*92+170;
[['4.1 data servicing: a tale of three jobs','38-39'],['4.2 navigating the BI tool space','40'],['4.3 the arc of adoption','41-42']].forEach(([s,n],i)=>{const y=ys+i*96;text(s,90,y,44,'start');text(n,1300,y,44,'end',GREY);});
const y0=frame(1490,170,440,380,'browser');
const by=500;line(1540,by,1880,by,{strokeWidth:2.4});
[[1570,90],[1650,170],[1730,120],[1810,230]].forEach(([x,h])=>rect(x,by-h,60,h,{fill:'#999',fillStyle:'hachure',hachureGap:8,strokeWidth:2.6}));
signature();
