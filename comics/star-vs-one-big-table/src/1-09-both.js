// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-09-both.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: many teams do not choose: they do both. The star is the source, and a ready-made table (a data mart), wide or summed up, is the last step for one group of readers.
cCaption('so an keeps the star, and builds\na ready table for each reader.',150,{size:64});
obStar(420,600,0.95,['bookings','home','guest','day'],42);
person(1290,870,{s:0.6,mood:'happy',look:-1});cLabel('an',1235,780,{side:'left'});
cBubble('a mistake?\ni fix it in\nthe star.',930,470,{to:[1225,455],size:46,maxW:520});
arrow([[300,900],[270,960],[255,1042]],{strokeWidth:3.6});arrow([[420,900],[520,975],[690,1042]],{strokeWidth:3.6});arrow([[540,900],[790,950],[1160,1042]],{strokeWidth:3.6});
text('built again every night',960,945,42,'start',GREY);
const o={size:40,hh:60,rh:66};
obTab(45,1135,'one row per booking',[['booking',185,'end'],['city',180],['...',65]],[[327,'Hanoi','...'],[328,'Hanoi','...'],[329,'Da Nang','...']],o);
obTab(540,1135,'one row per home',[['home',260],['booked',175,'end']],[['Quiet Attic',16],['Beach Cabin',6],['Marina Flat',23]],o);
obTab(1035,1135,'one row per month',[['month',200],['bookings',215,'end']],[['2020-04',65],['2020-05',59],['2020-06',54]],o);
text('this is the big table',260,1436,40,'middle',GREY);
[['hoa',255],['bao, sales',750],['linh',1242]].forEach(([t,x],i)=>{person(x,1800,{s:0.44,mood:'happy',look:0});text(t,x,1862,46);});
signature();
