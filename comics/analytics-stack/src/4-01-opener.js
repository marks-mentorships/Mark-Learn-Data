// size: 1500x2000
// out: comics/analytics-stack/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about people using the modeled data, the warehouse now feeds a dashboard.
cChapter('chapter 4','using data','the models are ready. now everyone wants numbers.');
// warehouse feeding a dashboard
cyl(140,1010,300,340);
text('warehouse',290,1220,46);
arrow([[465,1180],[520,1160],[585,1170]],{stroke:BLUE,strokeWidth:3.4});
frame(610,900,760,560,'browser');
text('dashboard',990,1530,50,'middle',GREY);
line(680,1400,1310,1400,{strokeWidth:2.6});
[150,230,190,300,370].forEach((h,i)=>rect(720+i*115,1400-h,70,h,{strokeWidth:2.8}));
signature();
