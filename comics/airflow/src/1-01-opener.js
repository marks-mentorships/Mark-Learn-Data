// size: 1500x2000
// out: comics/airflow/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: Chapter 1 is about turning loose scripts into one pipeline that Airflow runs.
cChapter('chapter 1','the first dag','from loose scripts to one pipeline');
const y=1050;
[240,620,1000].forEach(x=>rect(x,y,260,170));
arrow([[510,y+85],[560,y+70],[610,y+85]]);arrow([[890,y+85],[940,y+70],[990,y+85]]);
ell(370,y-140,150,150);line(370,y-140,370,y-195,{strokeWidth:2.6});line(370,y-140,410,y-120,{strokeWidth:3});
person(750,1830,{s:0.55,pose:'think',mood:'neutral'});
text('an',750,1910,50);
signature();
