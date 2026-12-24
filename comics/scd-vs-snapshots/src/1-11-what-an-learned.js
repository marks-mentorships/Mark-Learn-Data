// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: a typo, or nobody asks about the past: type 1. prices that reports must remember: type 2. one step back: type 3. a small table and simple queries: a copy a day.
text('what an learned',W/2,190,96);
text('ask first: what will people want to know about the past?',W/2,285,44,'middle',GREY);
highlight(942,592,212,78);
rect(90,350,1320,585);line(90,440,1410,440,{strokeWidth:2.4});line(910,350,910,935,{strokeWidth:1.6,stroke:GREY,roughness:0.6});
text('if ...',130,412,46,'start',GREY);text('take ...',960,412,46,'start',GREY);
[['nobody asks, or it was a typo','type 1'],['reports must remember the price','type 2'],['a small table, simple queries','a copy a day'],['one step back is enough','type 3']].forEach(([a,b],i)=>{const y=530+i*118,c=i===3?GREY:INK;
  text(a,130,y,46,'start',c);text(b,960,y,56,'start',c);});
text('type 3 is rare. types 4 to 7 split or mix these ideas.',W/2,1005,42,'middle',GREY);
const gy=1870,s=0.68,head=gy-790*s;
person(260,gy,{s,mood:'happy',look:1});cLabel('an',320,1690);
text('in one breath:',930,1140,52,'middle',GREY);
cBubble('type 1 forgets, type 3 keeps one step, type 2 keeps a row per change, a daily copy keeps every day: pick by what people will ask.',930,1435,{to:[330,1400],size:48,maxW:620});
signature();
