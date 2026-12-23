// size: 1500x2000
// out: comics/docker/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about Docker: a program and everything it needs, packed in one box that runs anywhere.
text('docker,',750,230,130);text('drawn',750,380,130);
text('a comic in four chapters',750,480,56,'middle',GREY);
const g={stroke:GREY,strokeWidth:2.6};
[130,620,1110].forEach(x=>{rect(x,590,260,170,g);line(x-30,800,x+290,800,g);line(x-30,800,x,762,g);line(x+290,800,x+260,762,g);
  line(560,1000,x+130,815,{stroke:GREY,strokeWidth:2.4,strokeLineDash:[6,16],roughness:0.6});});
// papers and small boxes looking out of the big box
const w={fill:'#fff',fillStyle:'solid'};
rect(200,1000,250,300,w);text('report.py',325,1075,42);[1130,1170].forEach(y=>line(235,y,415,y,{strokeWidth:2}));
rect(470,960,290,340,w);text('bookings.csv',615,1035,42);[1090,1130,1170].forEach(y=>line(505,y,725,y,{strokeWidth:2}));
rect(780,1080,270,130,w);text('python 3.13',915,1158,42);
rect(810,940,220,120,w);text('tabulate',920,1013,42);
// the box
rect(160,1240,930,440,{fill:'#fff',fillStyle:'solid',strokeWidth:4});
curve([[160,1240],[90,1180],[40,1140]]);curve([[40,1140],[110,1145],[200,1200]]);curve([[200,1200],[180,1220],[160,1240]]);
curve([[1090,1240],[1140,1180],[1180,1120]]);curve([[1180,1120],[1120,1140],[1050,1200]]);curve([[1050,1200],[1070,1220],[1090,1240]]);
highlight(380,1400,490,100);text('homestay-table',625,1475,70);
person(1300,1810,{s:0.65,pose:'wave',mood:'happy',look:-1});
text('an',1300,1875,50);
signature();
