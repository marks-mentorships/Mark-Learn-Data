// size: 2000x1125
// out: decks/analytics-stack/images/26-arc-of-adoption.png
// Reader gets: data use grows from ad-hoc queries to dashboards to self-service (which needs shared definitions), the loop feeds itself, and the questions mature from reporting to insights to predictions.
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

// the loop
text('more data',330,725,44); text('more questions',1000,725,44); text('more requests',1660,725,44);
arrow([[470,715],[520,705],[570,715]],{strokeWidth:2.6});
arrow([[1190,715],[1240,705],[1290,715]],{strokeWidth:2.6});
arrow([[1660,755],[1500,800],[1000,810],[500,800],[340,762]],{stroke:BLUE,strokeWidth:3});

// maturity ladder
text('maturity ladder',60,860,40,'start',GREY);
['reporting','insights','predictions'].forEach((t,i)=>text(t,cx[i],915,50));
lines(['how many new users','last week?'],cx[0],962,38,46,'middle',GREY);
lines(['churn + CRM data: sales','chases the wrong segment'],cx[1],962,38,46,'middle',GREY);
lines(['7+ friends in 10 days','tend to stay'],cx[2],962,38,46,'middle',GREY);
arrow([[520,905],[590,895],[680,905]],{strokeWidth:2.6});
arrow([[1330,905],[1400,895],[1470,905]],{strokeWidth:2.6});
signature();
