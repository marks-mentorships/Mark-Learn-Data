// size: 1500x2000
// out: comics/snowflake/images/1-03-three-layers.png
// kit: tools/comic-kit.js
// Reader gets: snowflake has three layers: cloud services plans the query, compute runs it, storage holds the data.
cCaption('an follows one query down through three layers',150,{size:64,maxW:1200});
highlight(625,746,650,56);
[[330,'cloud services'],[600,'compute (warehouses)'],[870,'storage']].forEach(([y,n])=>{rect(450,y,1000,230);text(n,950,y+68,54);});
text('login, planning, metadata',950,490,42);
text('runs the query,',950,725,40);text('billed per second while it runs',950,787,40);
text('small column files, billed per TB a month',950,1030,40);
rect(40,330,360,200,{strokeWidth:2.6});text('SELECT',220,415,40);text('COUNT(*) ...',220,475,40);
arrow([[220,545],[250,700],[225,900],[260,1060],[430,1090]],{stroke:BLUE,strokeWidth:4});
const gy=1870,s=0.55,head=gy-790*s;
person(420,gy,{s,pose:'wave',mood:'happy',look:1});
cLabel('an',375,gy-220,{side:'left'});
cBubble('the middle layer is where the money goes.',720,1248,{to:[440,head],size:50,maxW:700});
signature();
