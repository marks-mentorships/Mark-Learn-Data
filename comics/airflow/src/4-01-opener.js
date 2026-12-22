// size: 1500x2000
// out: comics/airflow/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: Chapter 4 is about running many dags safely when the company depends on them.
cChapter('chapter 4','production','more machines, more rules, fewer surprises');
rect(160,1010,240,200);text('1 machine',280,1270,44,'middle',GREY);
arrow([[450,1110],[560,1095],[690,1110]],{stroke:BLUE,strokeWidth:3.4});
[[770,900],[1070,900],[770,1150],[1070,1150]].forEach(([x,y])=>rect(x,y,240,200));
text('4 machines',1040,1420,44,'middle',GREY);
const gy=1860,s=0.55;
person(300,gy,{s,mood:'happy',look:1});person(560,gy,{s,look:1});
text('an',300,gy+80,50);text('tuan',560,gy+80,50);
signature();
