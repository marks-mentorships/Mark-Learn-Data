// size: 2000x1125
// out: decks/analytics-stack/images/30-models-on-models.png
// Reader gets: models can be built on other models, and the one you save as a real table is rebuilt from its upstream models every morning.
text('lineage: models built on models',1000,115,80);
// violet swipe under bookings_revenue
highlight(750,285,540,290);
// sources
[['homestay_bookings',260],['homestay_listings',450]].forEach(([n,y])=>{rect(70,y,500,130);text(n,320,y+82,42);});
text('raw tables',320,235,38,'middle',GREY);
// revenue model
rect(770,305,500,250);
text('bookings_revenue',1020,375,46);
lines(['gmv','host_revenue'],1020,445,40,62,'middle',GREY);
// profit model
rect(1470,335,460,200);
text('bookings_profit',1700,425,44);
text('profit',1700,490,38,'middle',GREY);
// lineage arrows
arrow([[575,325],[680,350],[765,390]],{strokeWidth:2.8});
arrow([[575,515],[680,490],[765,470]],{strokeWidth:2.8});
arrow([[1275,430],[1370,420],[1465,430]],{strokeWidth:2.8});
// persisted table
arrow([[1020,570],[1010,620],[1020,670]],{strokeWidth:2.8});
cyl(890,680,260,240);
text('real table',1020,820,40);
text('refreshed daily at',1220,775,46,'start');
text('7am',1235,870,64,'start');
ell(1308,848,190,100,{stroke:BLUE,strokeWidth:3});
// rebuild order
text('upstream models',300,745,40,'middle',GREY);
text('rebuilt first',300,800,46,'middle');
arrow([[840,830],[640,880],[390,840]],{strokeWidth:2.6,stroke:GREY});
arrow([[300,680],[310,640],[320,600]],{strokeWidth:2.6,stroke:GREY});
signature();
