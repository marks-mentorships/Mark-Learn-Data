// size: 1500x2000
// out: comics/data-modeling/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about homes that change over time, and tables that remember what was true before.
cChapter('chapter 3','when things change','an teaches the tables to remember');
// doodle: a front door with an old sign crossed out and a newer one hung under it
rect(470,860,560,980,{strokeWidth:3.6});rect(520,910,460,880,{strokeWidth:2});
ell(930,1450,44,44,{strokeWidth:3});line(380,1840,1120,1840,{strokeWidth:2.6});
[640,860].forEach(x=>ell(x,960,18,18,{fill:INK,fillStyle:'solid',strokeWidth:2}));
line(640,960,610,1040,{strokeWidth:2.4});line(860,960,890,1040,{strokeWidth:2.4});
rect(560,1040,380,130,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});text('private room',750,1122,50);
line(580,1114,920,1096,{stroke:BLUE,strokeWidth:5});
line(630,1170,610,1240,{strokeWidth:2.4});line(870,1170,890,1240,{strokeWidth:2.4});
rect(560,1240,380,140,{strokeWidth:4,fill:'#fff',fillStyle:'solid'});text('entire home',750,1328,54);
signature();
