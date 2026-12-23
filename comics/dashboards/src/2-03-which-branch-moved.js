// size: 1500x2000
// out: comics/dashboards/images/2-03-which-branch-moved.png
// kit: tools/comic-kit.js
// Reader gets: compare the branches by relative change, because visits, shares and dollars are in different units.
cCaption('visits, percent, dollars: three units. so an compares the change of each.',150,{size:60,maxW:1300});
[['branch',70,'start'],['january',750,'end'],['february',1000,'end'],['change',1230,'end']].forEach(([n,x,a])=>text(n,x,390,42,a,GREY));
line(60,420,1440,420,{strokeWidth:2.6,roughness:0.6});
highlight(1110,630,135,62);
[['visits','63,779','59,164','-7.2%',7.2],['conversion','4.62%','3.83%','-17.0%',17.0],['average booking value','452.38','450.00','-0.5%',0.5],['paid revenue','1,333,160','1,020,600','-23.4%',23.4]].forEach(([n,j,f,c,len],i)=>{
  const top0=450+i*170,y=top0+55;text(n,70,y,44,'start');text(j,750,y,44,'end');text(f,1000,y,44,'end');text(c,1230,y,44,'end');
  // bar hangs down from the row top, 5px per point of change
  rect(1320,top0,60,len*5,{fill:INK,fillStyle:'solid',strokeWidth:1.6,roughness:0.4});});
line(60,942,1440,942,{strokeWidth:3,roughness:0.6});
text('change = (new - old) / old',750,1150,42,'middle',GREY);
lines(['february also has 3 fewer days,','so fewer visits is no surprise'],750,1230,42,56,'middle',GREY);
const gy=1880,s=0.6,head=gy-790*s;
person(260,gy,{s,mood:'happy',look:1});
cBubble('conversion fell most. follow that branch.',890,1520,{to:[290,head],size:50,maxW:560});
cLabel('an',310,1740);
signature();
