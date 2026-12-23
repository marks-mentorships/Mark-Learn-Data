// size: 1500x2000
// out: comics/terraform/images/2-10-a-list-anyone-can-edit.png
// kit: tools/comic-kit.js
// Reader gets: the list of things can live in a plain YAML file, so people can change it without touching the code.
cCaption('hoa wants a new table. hoa does not need to learn terraform for that.',95,{size:58,maxW:1200});
let y=frame(40,215,920,800,'editor','tables.yaml');
lines(['- name: bookings','  layer: silver','  columns: [id, user_id, listing_id, created_at]','  enabled: true',
 '- name: listings','  layer: silver','  columns: [id, host_id, city]','  enabled: true',
 '- name: daily_revenue','  layer: gold','  columns: [day, revenue]','  enabled: true',
 '- name: old_payments','  layer: bronze','  columns: [id]','  enabled: false'],75,y+42,38,44);
[['lake/silver/','bookings.json'],['lake/silver/','listings.json'],['lake/gold/','daily_revenue.json']].forEach(([a,b],i)=>{
  const v=260+i*200;rect(1060,v,380,150);text(a,1250,v+62,38);text(b,1250,v+115,38);});
rect(1060,860,380,110,{stroke:GREY,strokeLineDash:[14,12]}); text('old_payments',1250,928,38,'middle',GREY);
arrow([[500,1018],[520,1045],[500,1075]],{stroke:BLUE,strokeWidth:4});
y=frame(40,1085,920,350,'editor','main.tf');
highlight(474,y+160,208,48);
lines(['locals {','  all_tables = yamldecode(file("tables.yaml"))','  tables = { for t in local.all_tables :','             t.name => t if t.enabled }','}'],75,y+48,38,48);
text('text becomes a list',1010,1195,40,'start',GREY); line(995,1185,830,1238,{strokeWidth:2,stroke:GREY});
text('only these',1010,1330,40,'start',GREY); line(995,1318,712,1335,{strokeWidth:2,stroke:GREY});
text('then: for_each = local.tables',600,1485,40,'middle',GREY);
const gy=1890,s=0.48,head=gy-790*s;
person(110,gy,{s,pose:'point',to:[215,1445],mood:'happy',look:1});
person(1390,gy,{s,mood:'happy',look:-1});
cBubble('i add four lines to the list?',500,1680,{to:[185,1615],size:44,maxW:300});
cBubble('yes. and i read the plan.',1000,1680,{to:[1330,head+10],size:44,maxW:300});
text('hoa',110,1955,40); cLabel('an',1350,1830,{side:'left'});
signature();
