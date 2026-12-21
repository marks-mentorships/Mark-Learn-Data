// size: 2000x1125
// out: decks/analytics-stack/images/12-ch2.png
// Reader gets: chapter 2 of the book is centralizing data: four sections on slides 12-23.
text('chapter 2',90,190,104,'start');
const names=['centralizing data'];
const ts=names.map((s,i)=>text(s,90,320+i*92,72,'start'));
const g=highlight(70,320-72+10,Math.max(...names.map(s=>s.length))*72*0.5+40,names.length*92-4);svg.insertBefore(g,ts[0]);
const ys=320+(names.length-1)*92+170;
[['2.1 consolidating data from source systems','13-14'],['2.2 understanding the data warehouse','15-17'],['2.3 ETL vs. ELT: what\u2019s the big deal?','18-19'],['2.4 transforming data in the ELT paradigm','20-22']].forEach(([s,n],i)=>{const y=ys+i*96;text(s,90,y,44,'start');text(n,1300,y,44,'end',GREY);});
cyl(1620,300,200,250);
arrow([[1500,170],[1560,230],[1640,300]],{strokeWidth:3});
arrow([[1720,120],[1722,190],[1720,275]],{strokeWidth:3});
arrow([[1900,170],[1850,230],[1800,300]],{strokeWidth:3});
arrow([[1500,480],[1550,450],[1600,440]],{strokeWidth:3});
arrow([[1900,480],[1860,450],[1835,440]],{strokeWidth:3});
signature();
