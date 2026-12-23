// size: 1500x2000
// out: comics/cicd/images/4-07-smoke-test.png
// kit: tools/comic-kit.js
// Reader gets: a smoke test asks the finished file one blunt question, is there anything here, and it can catch what green tests miss.
const tick=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.5,y,x-r*0.12,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x-r*0.12,y+r*0.42,x+r*0.52,y-r*0.42,{strokeWidth:3.6,roughness:0.8});};
const cross=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.42,y-r*0.42,x+r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x+r*0.42,y-r*0.42,x-r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});};
cCaption('an rehearses on the laptop, and plants a\nmistake: every paid booking becomes pending.',180,{size:60,maxW:1450});
const a=frame(60,420,1380,210,'terminal','dbt build');
text('Done. PASS=22 WARN=0 ERROR=0 ... TOTAL=22',100,a+88,42,'start');tick(1350,a+72,42);
text('pending is an allowed status, so no data test complains',750,715,40,'middle',GREY);
const b=frame(60,780,1380,360,'terminal','smoke test');
highlight(90,b+116,430,56);
lines(['$ python scripts/smoke_test.py site/releases/.new/stays.duckdb','0 cities, revenue 0.00','smoke test failed: city_revenue is empty'],100,b+80,40,76);
cross(1350,b+220,42);
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1310,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('22 green ticks, and an empty table.',560,1340,{to:[250,head+40],size:44,maxW:500});
cBubble('that is why you ask the finished file.',860,1650,{to:[1250,head+40],size:44,maxW:500});
cLabel('an',220,1720);cLabel('tuan',1280,1800,{side:'left'});
signature();
