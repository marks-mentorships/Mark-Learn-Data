// size: 1500x2000
// out: comics/dashboards/images/2-02-three-branches.png
// kit: tools/comic-kit.js
// Reader gets: a metric tree splits a metric into parts that multiply back to it exactly.
cCaption('a total cannot say why it moved. so an splits revenue into parts.',150,{size:62,maxW:1200});
rect(470,320,560,170,{strokeWidth:3});text('paid revenue, january',750,385,44);text('1,333,160',750,462,60);
[[60,'visits','63,779',['how many came']],[540,'conversion','4.62%',['paid bookings','/ visits']],[1020,'average booking value','452.38',['paid revenue','/ paid bookings']]].forEach(([x,n,v,g])=>{
  const c=x+210;line(750,490,c,630,{strokeWidth:2.6});rect(x,630,420,170,{strokeWidth:3});
  text(n,c,695,n.length>12?38:44);text(v,c,772,60);lines(g,c,860,38,48,'middle',GREY);});
text('\u00d7',510,738,70);text('\u00d7',990,738,70);
highlight(95,1005,1310,72);
text('visits \u00d7 (bookings / visits) \u00d7 (revenue / bookings) = revenue',750,1055,44);
text('numbers are rounded here',750,1140,38,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(160,gy,{s,mood:'unsure',look:1});
person(1340,gy,{s,pose:'point',to:[1150,1500],mood:'neutral',look:-1});
cBubble('why did we earn less in february?',400,1300,{to:[190,head],size:46,maxW:440});
cBubble('one of these three moved. let\u2019s look.',970,1370,{to:[1340,head],size:46,maxW:440});
text('linh',160,1950,44);
cLabel('an',1320,1770,{side:'left'});
signature();
