// size: 1500x2000
// out: comics/snowflake/images/1-02-storage-and-compute.png
// kit: tools/comic-kit.js
// Reader gets: snowflake keeps one copy of the tables, and separate warehouses read it, so they do not slow each other down.
cCaption('in snowflake, storing data and running queries are two separate things',150,{size:62,maxW:1350});
highlight(1228,547,186,50);
[[50,'LEARN_WH_LOAD','loading files',INK],[540,'LEARN_WH','running queries',INK],[1030,'COMPUTE_WH','suspended, 0 credits',GREY]].forEach(([x,n,d,c])=>{
  rect(x,400,420,230,{stroke:c});text('warehouse',x+210,450,38,'middle',GREY);text(n,x+210,515,42,'middle',c);text(d,x+210,585,38,'middle',c);});
text('z z z',1330,375,48,'middle',GREY);
line(260,635,420,732);line(750,635,750,715);line(1240,635,1080,732,{stroke:GREY});
// own cylinder: at this width cyl()'s rough ellipse is visibly narrower than its walls
ell(750,790,1085,140);line(250,790,250,930);line(1250,790,1250,930);curve([[250,930],[500,985],[750,1000],[1000,985],[1250,930]]);
text('storage: one copy of the tables',750,930,46);
const gy=1870,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'unsure',look:1});person(1200,gy,{s,mood:'happy',look:-1});
cLabel('tuan',255,gy-220,{side:'left'});cLabel('an',1245,gy-220);
cBubble('so a heavy load won\u2019t slow your queries?',420,1190,{to:[310,head],size:44,maxW:440});
cBubble('right. each warehouse is its own compute.',1080,1190,{to:[1190,head],size:44,maxW:440});
signature();
