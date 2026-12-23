// size: 1500x2000
// out: comics/docker/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about running programs in containers and looking inside them.
cChapter('chapter 1','a box that runs anywhere','an stops sending scripts and starts sending boxes');
// image: a sealed parcel
rect(360,960,780,300,{strokeWidth:3.6});
line(725,960,725,1260,{strokeWidth:2.2});line(775,960,775,1260,{strokeWidth:2.2});
line(360,1005,1140,1005,{strokeWidth:2.2});line(360,1045,1140,1045,{strokeWidth:2.2});
rect(390,1100,720,90,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});
text('python:3.13.18-slim-bookworm',750,1160,44);
text('image',1250,1125,46,'middle',GREY);
arrow([[480,1280],[350,1400],[260,1520]]);
arrow([[750,1280],[742,1400],[750,1520]],{stroke:BLUE});
arrow([[1020,1280],[1150,1400],[1240,1520]]);
[260,750,1240].forEach(x=>{rect(x-170,1580,340,220,{strokeWidth:3.2});
  line(x-170,1580,x-215,1535);line(x+170,1580,x+215,1535);text('container',x,1710,46);});
signature();
