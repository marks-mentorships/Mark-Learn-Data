// size: 1500x2000
// out: comics/terminal/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about turning a long line into a command of your own, and keeping your settings.
cChapter('chapter 3','make the shell yours','one long line becomes one short word');
curve([[90,1000],[350,975],[650,1005],[950,975],[1200,1000],[1410,980]],{strokeWidth:3});
curve([[90,1150],[350,1125],[650,1155],[950,1125],[1200,1150],[1410,1130]],{strokeWidth:3});
line(90,1000,90,1150);line(1410,980,1410,1130);
text('cut -d, -f4 bookings.csv | tail -n +2 | sort | uniq -c | sort -rn',750,1078,38);
arrow([[750,1190],[765,1290],[750,1400]],{stroke:BLUE,strokeWidth:4});
rect(500,1430,500,180,{strokeWidth:4});rect(525,1445,450,135,{strokeWidth:2.4});
text('daily-report',750,1532,62);
signature();
