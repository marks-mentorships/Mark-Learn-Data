// size: 2000x1125
// out: decks/analytics-stack/images/25-analyst-bottleneck.png
// Reader gets: every business question waits on one analyst who holds the mapping from a business term to a table in their head.
text('the analyst bottleneck',1000,115,80);
// people first, bubbles on top
person(210,1000,{s:0.45,pose:'rest',look:1});
person(930,1000,{s:0.45,pose:'rest',mood:'unsure',look:-1});
text('CEO',210,1065,40,'middle',GREY); text('analyst',930,1065,40,'middle',GREY);
// CEO speech bubble
ell(290,400,520,330,{strokeWidth:3});
line(250,560,215,640,{strokeWidth:3});line(300,562,235,642,{strokeWidth:3});
lines(['sales commission','for bookings in','this region?'],290,375,40,52,'middle');
// analyst thought bubble, mapping highlighted
highlight(720,282,680,240);
ell(1060,395,960,400,{strokeWidth:3});
ell(990,617,34,26,{strokeWidth:2.6});ell(964,642,20,16,{strokeWidth:2.4});
text('commission = 5% of closed deals',1060,335,38);
arrow([[1060,355],[1070,385],[1060,412]],{strokeWidth:2.6});
text('closed_deals',1060,468,44);
text('(amount, months, payment_received)',1060,515,38);
// queue of waiting requests
[0,1,2].forEach(i=>{const x=1330+(i%2)*30,y=700+i*100;rect(x,y,300,80,{strokeWidth:2.8});text('request '+(i+1),x+150,y+54,38);});
text('waits days',1480,655,44);
arrow([[1320,860],[1230,845],[1110,850]],{stroke:BLUE,strokeWidth:3});
// leaving risk
lines(['if the analyst','leaves, the mapping','leaves too'],1560,230,38,50,'start',GREY);
signature();
