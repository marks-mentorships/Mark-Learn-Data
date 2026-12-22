// size: 1500x2000
// out: comics/spark/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about splitting one big job into small pieces.
cChapter('chapter 1','one big job, many small pieces','the bookings are in the warehouse. the app\u2019s view log is not.');
for(let i=0;i<8;i++)rect(700,1710-i*95,430,82,{fill:'#fff',fillStyle:'solid'});
text('events',915,995,60);
text('8 files, about 20 GB',915,1855,48,'middle',GREY);
person(380,1800,{s:0.6,pose:'think',mood:'unsure',look:1});
cLabel('an',330,1600,{side:'left'});
signature();
