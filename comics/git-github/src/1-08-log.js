// size: 1500x2000
// out: comics/git-github/images/1-08-log.png
// kit: tools/comic-kit.js
// Reader gets: git log lists every commit, newest first, and you can filter it by file or by word.
cCaption('now the folder has a history. an asks it questions.',170,{size:64,maxW:1100});
frame(100,360,1300,720,'terminal');
highlight(130,829,815,54);
['$ git log --oneline','6f39ece Add gitignore','c4b3342 Skip cancelled orders in revenue','7748107 Add revenue query','4c3612f Add city report','baf7fcd Add daily bookings query',
 '$ git log --oneline -- revenue.sql','c4b3342 Skip cancelled orders in revenue','7748107 Add revenue query','$ git log --oneline --grep=city','4c3612f Add city report']
 .forEach((l,i)=>text(l,140,490+i*54,40,'start',l[0]==='$'||i===7?INK:GREY));
arrow([[1020,760],[1035,660],[1020,540]]);
text('newest on top',1190,665,42);
const gy=1870,s=0.68,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('only two commits ever touched revenue.sql.',850,1290,{to:[340,head],size:50,maxW:520});
cLabel('an',370,1700);
signature();
