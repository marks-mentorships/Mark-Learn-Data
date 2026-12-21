// size: 2000x1125
// out: decks/analytics-stack/images/43-arc-of-adoption.png
// Reader gets: data use grows from ad-hoc queries to dashboards to self-service (which needs shared definitions), the loop feeds itself.
text('the arc of adoption',1000,115,80);

// violet behind self-service, drawn first
highlight(1440,168,440,72);

const cx=[340,1000,1660];
['1. ad-hoc queries','2. dashboards','3. self-service'].forEach((t,i)=>text(t,cx[i],218,54));

// step 1: a question and a one-off query
ell(340,310,440,92,{strokeWidth:3});
text('how do you know?',340,322,42);
arrow([[340,364],[352,385],[340,402]],{strokeWidth:2.6});
rect(110,415,460,125,{strokeWidth:3});
lines(['select count(*)','from signups;'],140,470,42,52,'start');
text('one-off answer',340,595,40,'middle',GREY);

// step 2: a weekly dashboard
frame(740,270,520,260,'browser','');
text('weekly product',770,395,40,'start',GREY);
[60,90,70,115,140].forEach((h,i)=>rect(1000+i*45,510-h,30,h,{strokeWidth:2.4}));
text('repeat questions, automated',1000,582,40,'middle',GREY);

// step 3: explore on your own
frame(1400,270,520,260,'browser','');
rect(1425,350,150,54,{strokeWidth:2.4}); text('region',1500,392,38);
rect(1425,425,150,54,{strokeWidth:2.4}); text('month',1500,467,38);
[70,110,85,140,100].forEach((h,i)=>rect(1625+i*52,510-h,34,h,{strokeWidth:2.4}));
text('explore on your own',1660,582,40);
text('only on shared definitions',1660,628,40,'middle',GREY);

arrow([[590,420],[655,405],[722,420]],{strokeWidth:3});
arrow([[1280,420],[1335,405],[1382,420]],{strokeWidth:3});

// the loop: three boxes, each one feeds the next, then back to the start
[340,1000,1660].forEach((x,k)=>rect(x-200,715,400,96,{strokeWidth:3}));
text('more data',340,780,48); text('more questions',1000,780,48); text('more requests',1660,780,48);
arrow([[550,763],[600,755],[780,763]],{strokeWidth:3});
arrow([[1210,763],[1260,755],[1440,763]],{strokeWidth:3});
arrow([[1660,830],[1560,930],[1000,975],[440,930],[340,838]],{stroke:BLUE,strokeWidth:3.4});
text('the loop feeds itself',1000,1045,46);
signature();
