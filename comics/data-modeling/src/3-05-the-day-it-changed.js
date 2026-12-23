// size: 1500x2000
// out: comics/data-modeling/images/3-05-the-day-it-changed.png
// kit: tools/comic-kit.js
// Reader gets: a version is valid from its first day up to, but not including, its last day, so every day belongs to exactly one version.
const tick=(x,y)=>{curve([[x,y],[x+14,y+20],[x+22,y+26]],{strokeWidth:5});curve([[x+22,y+26],[x+40,y-8],[x+68,y-34]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
cCaption('one version ends on february 1. the next one starts that same day.',130,{size:60});
line(150,335,736,335,{strokeWidth:12,roughness:0.8});line(764,410,1350,410,{strokeWidth:12,roughness:0.8});
ell(750,335,30,30,{fill:'#fff',fillStyle:'solid',strokeWidth:4,roughness:0.6});
ell(750,410,32,32,{fill:INK,fillStyle:'solid',strokeWidth:3});
ell(750,372,96,150,{stroke:BLUE,strokeWidth:4,roughness:1});
text('key 13, 600,000',420,308,44);text('key 14, 700,000',1080,385,44);text('2020-02-01',750,495,44);
const res=(y,rows)=>{text('result',1380,y,38,'end',GREY);line(1060,y+14,1390,y+14,{strokeWidth:2});
  rows.forEach(([k,p],i)=>{text(k,1110,y+62+i*50,40,'end');text(p,1380,y+62+i*50,40,'end');});};
let y=frame(60,525,1380,290,'editor');
lines(["SELECT listing_key, nightly_price_vnd","FROM dim_listing_history","WHERE listing_id = 8",
  "  AND DATE '2020-02-01' BETWEEN valid_from AND valid_to;"],100,y+55,38,50);
res(y+40,[['13','600,000'],['14','700,000']]);
cross(120,855);text('BETWEEN counts both ends: 2 rows',175,870,44,'start');
highlight(534,1190,214,52);
y=frame(60,905,1380,340,'editor');
lines(["SELECT listing_key, nightly_price_vnd","FROM dim_listing_history","WHERE listing_id = 8",
  "  AND DATE '2020-02-01' >= valid_from","  AND DATE '2020-02-01' <  valid_to;"],100,y+55,38,50);
res(y+40,[['14','700,000']]);
tick(90,1288);text('end left out: 1 row',175,1305,44,'start');
const gy=1890,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'neutral',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cBubble('two rows means that day\u2019s money counts twice.',540,1495,{to:[160,head-6],size:44,maxW:440});
cBubble('so the last day is out. the next version has it.',890,1755,{to:[1345,head-6],size:44,maxW:440});
cLabel('tuan',190,1760);cLabel('an',1310,1760,{side:'left'});
signature();
