// size: 1500x2000
// out: comics/dashboards/images/3-10-parts-that-add-up.png
// kit: tools/comic-kit.js
// Reader gets: every part of a page must use the same filter and the same definition, so the parts add up to the total.
cCaption('linh gets out a calculator. the bars must add up to the number on top.',130,{size:62,maxW:1250});
const data=[['Hanoi',394020],['Da Nang',316520],['Ho Chi Minh City',262941],['Hoi An',120358],['Da Lat',85143],['Hue',21018]];
highlight(355,1076,340,62);
frame(40,270,920,900,'browser');
text('Month  2026-03',80,405,42,'start');
text('Paid revenue',80,475,42,'start');text('$1,200,000',80,570,90,'start');
data.forEach(([n,v],i)=>{const y=630+i*66,w=v/394020*340;text(n,390,y+34,38,'end');rect(410,y+6,w,36,{strokeWidth:2,roughness:0.7,fill:GREY,fillStyle:'hachure'});
  text(v.toLocaleString('en-US'),425+w,y+36,38,'start');});
line(360,1045,900,1045);
text('= 1,200,000',525,1124,52);line(730,1100,750,1125,{strokeWidth:5});line(750,1125,795,1065,{strokeWidth:5});
frame(990,520,470,650,'browser');
text('Month  2026-03',1020,645,38,'start');
text('Paid revenue',1020,705,38,'start');text('$1,200,000',1020,775,60,'start');
data.forEach(([n,v],i)=>rect(1020,815+i*40,v/394020*340*1.125,24,{strokeWidth:1.8,roughness:0.7,fill:GREY,fillStyle:'hachure'}));
line(1020,1065,1430,1065);
text('= 1,350,000',1020,1125,46,'start');line(1340,1090,1385,1135,{strokeWidth:5});line(1385,1090,1340,1135,{strokeWidth:5});
text('one filter, one definition, every query',500,1215,40);
text('two rules on one page',1225,1215,40);
const gy=1900,s=0.5,head=gy-790*s;
person(160,gy,{s,pose:'think',mood:'happy',look:1});
person(1330,gy,{s,mood:'happy',look:-1});
cBubble('it adds up. to the dollar.',400,1370,{to:[175,head],size:46,maxW:400});
cBubble('same rule in every query. that is the trick.',1080,1358,{to:[1320,head],size:44,maxW:580});
cLabel('linh',230,1850);cLabel('an',1270,1850,{side:'left'});
signature();
