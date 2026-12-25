// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-06-stopped-at-the-source.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a contract check runs on the pull request in the app, so the rename stops before any data is sent and the bookings keep coming in.
cCaption('with a contract, the rename stops\non friday, on tuan\u2019s own screen.',150,{size:64});
frame(90,320,850,690,'editor','pull request: a nicer name');
text('friday 17:00',905,455,42,'end',GREY);
text('-',135,480,56,'start',GREY);text('amount_vnd',185,480,54,'start',GREY);
text('+',130,565,56,'start');text('price_vnd',185,565,54,'start');
line(120,615,910,615,{strokeWidth:2.4});
highlight(215,652,560,76);
kCross(165,690,1);text('contract check: failed',235,706,50,'start');
text('amount_vnd is in the contract',235,775,42,'start',GREY);
rect(140,840,280,110,{strokeWidth:3});text('merge',280,912,52,'middle',GREY);
line(125,830,435,960,{strokeWidth:5});line(125,960,435,830,{strokeWidth:5});
text('pull request: a change that waits for a yes',90,1070,40,'start',GREY);
person(1220,1230,{s:0.58,mood:'neutral',look:-1});cLabel('tuan',1265,1110);
cBubble('an needs\nthis column.\ni will\nask first.',1215,490,{to:[1218,764],size:44,maxW:300});
// the wall: the bookings go through, only the rename stays in front of it
kWall(560,1160,650,330,{leaf:0});
text('contract',400,1230,46);kPaper(315,1255,170,215,true);
text('amount_vnd',90,1605,48,'start');arrow([[382,1590],[520,1586],[684,1590]],{strokeWidth:4});
text('price_vnd',90,1745,48,'start');arrow([[345,1730],[400,1726],[455,1730]],{strokeWidth:4});kCross(508,1730,1.2);
text('raw_bookings, monday 5:00',700,1380,46,'start');
kTable(700,1410,[['id',110,'end'],['listing_id',250,'end'],['amount_vnd',300,'end']],[['48','18','2,800,000'],['49','8','3,600,000'],['50','18','8,400,000']],{size:44,rh:80});
text('49 and 50 came with their price',700,1790,42,'start');
text('a made-up rename',60,H-50,38,'start',GREY);
signature();
