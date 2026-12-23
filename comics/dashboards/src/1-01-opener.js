// size: 1500x2000
// out: comics/dashboards/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about giving a metric one meaning and querying it without mistakes.
const y0=cChapter('chapter 1','one number, one meaning','the day of the two revenues, up close');
[[60,'1.20M'],[920,'1.35M']].forEach(([x,v])=>{frame(x,1100,520,400,'browser','revenue, march');text(v,x+260,1355,110);});
text('?',750,1400,300);
signature();
