// size: 1500x2000
// out: comics/dashboards/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about noticing a wrong number before the readers do.
cChapter('chapter 4','keep it trusted','a page can look fine and still be wrong');
frame(150,980,1100,720,'browser','Homestay revenue');
text('Paid revenue',540,1125,46,'middle',GREY);text('$1,200,000',540,1290,90);
curve([[220,1560],[380,1500],[520,1530],[700,1470],[900,1400]],{strokeWidth:4});
ell(1010,1450,170,170);ell(985,1430,12,18,{fill:INK,fillStyle:'solid'});ell(1035,1430,12,18,{fill:INK,fillStyle:'solid'});curve([[970,1470],[1010,1500],[1050,1470]]);
// magnifying glass over the number, with a crack inside
ell(540,1260,640,380,{strokeWidth:9,roughness:0.8});line(748,1412,930,1650,{strokeWidth:22,roughness:0.6});
[[720,1100],[690,1180],[745,1230],[705,1300],[735,1420]].reduce((a,b)=>(line(...a,...b,{strokeWidth:3.6,roughness:0.5}),b));
line(690,1180,650,1150,{strokeWidth:2.6});line(745,1230,800,1245,{strokeWidth:2.6});
signature();
