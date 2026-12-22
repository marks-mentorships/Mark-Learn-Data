// size: 1500x2000
// out: comics/dbt/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 moves the project from an's laptop to a place where it runs every night for everyone.
cChapter('chapter 4','into production','an\u2019s project works. now it has to work\nwhen an is asleep.');
// closed laptop
rect(470,1290,360,46,{strokeWidth:3});rect(450,1336,400,30,{strokeWidth:3});
text('laptop, closed',650,1440,44,'middle',GREY);
arrow([[880,1330],[960,1305],[1040,1320]],{stroke:BLUE,strokeWidth:3.4});
cyl(1080,1170,270,300);text('prod',1215,1360,54);
// moon
curve([[1130,940],[1085,975],[1085,1040],[1125,1080],[1175,1085]]);curve([[1130,940],[1120,985],[1130,1040],[1175,1085]]);
// clock
ell(1300,1010,150,150);line(1300,1010,1300,955);line(1300,1010,1340,987);text('2:00',1300,1135,46);
const gy=1860,s=0.55;person(230,gy,{s,pose:'rest',mood:'happy',look:1});
cLabel('an',230+80*s,gy-380*s);
signature();
