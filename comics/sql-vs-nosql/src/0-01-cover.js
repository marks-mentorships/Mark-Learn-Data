// size: 1500x2000
// out: comics/sql-vs-nosql/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: the same booking 44 as rows in six tables that are tied together, and as one sheet of paper that holds it all.
text('SQL vs NoSQL',W/2,220,140);
text('one booking, kept in two ways.',W/2,325,56);
[[215,600,215,860],[560,600,350,860],[620,618,620,820],[190,940,190,1160],[330,940,560,1160]].forEach(([a,b,c,d])=>line(a,b,c,d,{strokeWidth:3.4}));
const T={size:44,hh:62,rh:76};
tab(60,480,'',[['users',290]],[['Jia Koh']],T);
tab(390,480,'',[['listings',390]],[['Lake View Studio']],T);
tab(60,820,'',[['bookings',370]],[['44: 1,500,000']],T);
tab(500,820,'',[['cities',280]],[['Hanoi']],T);
tab(60,1160,'',[['payments',330]],[['full']],T);
tab(460,1160,'',[['reviews',320]],[['5 stars']],T);
paper(890,480,550,818,{fold:95,sw:4});
highlight(925,535,365,84);
text('booking 44',940,600,62,'start');
lines(['Jia Koh','Lake View Studio','Hanoi','1,500,000','paid in full','5 stars'],940,725,54,96);
text('six tables',420,1400,56);text('one sheet',1165,1400,56);
person(780,1890,{s:0.62,pose:'think',mood:'unsure',look:1});
signature();
