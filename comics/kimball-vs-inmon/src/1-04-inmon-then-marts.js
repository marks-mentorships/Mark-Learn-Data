// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-04-inmon-then-marts.png
// kit: tools/comic-kit.js
// Reader gets: in Inmon's plan each team gets a data mart made from the central warehouse, and that mart may well be a star schema.
cCaption('then every team gets its own mart, made from the middle.',140,{size:62,maxW:1150});
cyl(600,275,300,210);text('the middle',750,412,46);
arrow([[590,400],[380,440],[270,545]],{strokeWidth:3.4});arrow([[750,492],[754,520],[750,548]],{strokeWidth:3.4});arrow([[910,400],[1120,440],[1230,545]],{strokeWidth:3.4});
const mart=(x,n)=>{rect(x,560,440,490,{strokeWidth:3.2});line(x,645,x+440,645,{strokeWidth:2.4});text(n,x+220,620,48);};
mart(40,'marketing');mart(1020,'finance');
highlight(604,576,292,62);mart(530,'sales');
const rows=(x,sub,r)=>{lines(sub,x+20,700,38,48,'start',GREY);r.forEach(([a,b],i)=>{text(a,x+20,830+i*80,40,'start');text(b,x+422,830+i*80,40,'end');});};
rows(40,['finished stays','VND by platform'],[['ios','471,950,000'],['web','293,350,000'],['android','228,450,000']]);
rows(1020,['finished stays, 2020','VND by month booked'],[['feb','172,000,000'],['march','207,650,000'],['april','181,650,000']]);
[[630,715,'date'],[870,715,'guest'],[750,985,'listing']].forEach(([x,y,n])=>{line(750,850,x,y,{strokeWidth:3});rect(x-75,y-38,150,76,{strokeWidth:2.8,fill:'#fff',fillStyle:'solid'});text(n,x,y+14,42);});
rect(655,800,190,100,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});text('stays',750,867,50);
const gy=1870,s=0.55,head=gy-790*s;
person(600,gy,{s,pose:'wave',mood:'happy',look:1});person(1230,gy,{s,mood:'happy',look:-1});
cBubble('look, mine\nis a star!',350,1230,{to:[580,head-4],size:48,maxW:500});
cBubble('a mart may be a star.\nthe middle stays\nin normal form.',1060,1235,{to:[1228,head-4],size:44,maxW:700});
cLabel('bao, sales',600-85*s,gy-250*s,{side:'left'});cLabel('tuan',1230+70*s,gy-250*s);
signature();
