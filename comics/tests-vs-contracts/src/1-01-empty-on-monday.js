// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-01-empty-on-monday.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: when the app renames a column, nothing breaks loudly. the dashboard only stops showing the new bookings.
cCaption('what if tuan renames one column\nin the app on friday?',150,{size:64});
text('friday 17:00',90,375,48,'start');
frame(90,405,780,220,'editor','the app: table bookings');
highlight(530,520,290,72);
text('amount_vnd',125,572,54,'start',GREY);line(118,558,430,552,{strokeWidth:5});
arrow([[446,556],[480,554],[518,556]]);text('price_vnd',552,572,54,'start');
person(1290,860,{s:0.58,mood:'happy',look:-1});text('tuan, engineer',1290,915,44);
cBubble('price_vnd is a nicer name.',960,765,{to:[1225,475],size:44,maxW:310});
text('monday 9:00',90,990,48,'start');
frame(90,1020,860,690,'browser','booked per day, in VND');
line(130,1610,910,1610,{strokeWidth:3});
[['wed 8',225,61,'1,800,000'],['thu 9',430,400,'11,800,000'],['fri 10',635],['sat 11',820]].forEach(([d,x,h,v])=>{
  text(d,x,1670,42);if(h){rect(x-62,1610-h,124,h,{strokeWidth:3,fill:INK,fillStyle:'hachure',hachureGap:16,fillWeight:1.6});text(v,x,1590-h,40);}});
ell(728,1480,380,210,{stroke:BLUE,strokeWidth:5});
person(1270,1825,{s:0.53,mood:'unsure',look:-1});text('linh, founder',1270,1880,44);
cBubble('i saw new bookings come in. where are they?',1220,1135,{to:[1262,1396],size:44,maxW:300});
signature();
