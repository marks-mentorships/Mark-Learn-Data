// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-02-type-1-forgets.png
// kit: tools/comic-kit.js
// Reader gets: type 1 overwrites the old value, so there is one row and only one answer. type 0 is the opposite: the first value stays for ever.
const tick=(x,y)=>{curve([[x-34,y],[x-20,y+20],[x-12,y+26]],{strokeWidth:5});curve([[x-12,y+26],[x+6,y-8],[x+34,y-34]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};

cCaption('type 1 writes the new price over the old one.',150,{size:64,maxW:1100});
rect(90,340,1320,240);line(90,420,1410,420,{strokeWidth:2.4});
text('listing_id',300,395,42,'end',GREY);text('title',350,395,42,'start',GREY);text('nightly_price_vnd',1380,395,42,'end',GREY);
text('8',300,520,52,'end');text('Train Street Flat',350,520,52,'start');
// the old prices, rubbed out
text('600,000',850,480,44,'start','#ccc');text('700,000',870,540,44,'start','#ccc');
[[840,470],[850,500],[845,530],[860,556]].forEach(([x,y])=>curve([[x,y],[x+60,y-14],[x+120,y+8],[x+190,y-10]],{stroke:'#ddd',strokeWidth:7,roughness:2.5}));
highlight(1088,456,308,92);text('900,000',1380,528,72,'end');
[['now?','900,000'],['before?',''],['on 4 january?','']].forEach(([q,a],i)=>{const x=90+i*455;rect(x,650,410,190,{strokeWidth:3});
  text(q,x+30,718,46,'start',GREY);if(a){text(a,x+30,800,56,'start');tick(x+340,780);}else cross(x+205,780);});
rect(90,920,1320,170,{strokeWidth:2.4,stroke:GREY});
text('type 0 is the opposite. the first price stays for ever: 600,000.',750,990,42);
text('right for 4 january, but only by luck.',750,1052,42,'middle',GREY);
const gy=1870,s=0.56,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1270,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('one UPDATE, and i am done.',500,1270,{to:[240,head-6],size:48,maxW:380});
cBubble('and nobody can ask about january.',860,1525,{to:[1225,head+20],size:48,maxW:380});
cLabel('tuan, engineer',285,1760);text('an, analyst',1200,1790,44,'end');
signature();
