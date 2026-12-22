// size: 1500x2000
// out: comics/snowflake/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about opening a snowflake account, keeping the bill small and loading the first files.
cChapter('chapter 1','a warehouse you rent','the company picked snowflake. an opens a trial account.');
rect(300,900,580,880,{strokeWidth:4});rect(330,930,520,850,{strokeWidth:2});
ell(810,1420,40,40,{fill:INK,fillStyle:'solid'});
line(590,1000,420,1080,{strokeWidth:2.4});line(590,1000,760,1080,{strokeWidth:2.4});ell(590,998,18,18,{fill:INK,fillStyle:'solid'});
rect(360,1080,460,210,{fill:'#fff',fillStyle:'solid'});
text('trial: 30 days',590,1160,50);text('or $400 of credits',590,1240,46);
line(200,1788,1300,1788,{strokeWidth:2,stroke:GREY});
person(1060,1780,{s:0.75,pose:'wave',mood:'happy',look:-1});
cLabel('an',1110,1500);
signature();
