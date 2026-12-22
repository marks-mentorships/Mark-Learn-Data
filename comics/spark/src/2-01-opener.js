// size: 1500x2000
// out: comics/spark/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about what happens when rows in different pieces must meet.
cChapter('chapter 2','when rows have to move','the log is in pieces. but hanoi is in more than one of them.');
const by=1030;
[140,580,1020].forEach((x,i)=>{rect(x,by,340,260,{strokeWidth:3});text('partition '+(i+1),x+170,by+310,40,'middle',GREY);});
text('Hanoi',310,by+150,64); text('Da Nang',750,by+150,52,'middle',GREY); text('Hanoi',1190,by+150,64);
curve([[310,by+80],[480,by-55],[750,by-90],[1020,by-55],[1190,by+80]],{strokeWidth:4,strokeLineDash:[6,18],roughness:0.6});
const gy=1900,s=0.6;
person(750,gy,{s,pose:'think',mood:'unsure'});
cLabel('an',820,gy-190);
signature();
