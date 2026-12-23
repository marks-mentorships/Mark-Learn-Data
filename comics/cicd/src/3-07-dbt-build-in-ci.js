// size: 1500x2000
// out: comics/cicd/images/3-07-dbt-build-in-ci.png
// kit: tools/comic-kit.js
// Reader gets: dbt build in CI builds the tables and tests the data, and a bad row stops everything that comes after it.
cCaption('the code is clean and the tests pass.\nbut listing 7 is now in a city called Sapa Town.',150,{size:60,maxW:1600});
lines(['data_tests:','  - accepted_values:','      arguments:','        values: [Hanoi, Hoi An, Da Nang, Sa Pa]'],80,360,40,56);
line(250,555,250,615,{stroke:GREY,strokeWidth:2.6});
rect(80,630,370,130);text('stg_listings',265,710,44);
rect(570,630,370,130,{strokeLineDash:[18,14],roughness:0.8});text('fct_bookings',755,710,44);
rect(1060,630,370,130,{strokeLineDash:[18,14],roughness:0.8});text('city_revenue',1245,710,44);
arrow([[458,695],[505,692],[560,695]]);arrow([[948,695],[995,692],[1050,695]]);
ell(440,630,80,80,{fill:'#fff',fillStyle:'solid'});line(422,612,458,648,{strokeWidth:4});line(458,612,422,648,{strokeWidth:4});
text('skipped',755,815,44,'middle',GREY);text('skipped',1245,815,44,'middle',GREY);
const t=frame(60,880,1380,500,'terminal','stays');
highlight(94,t+90,114,52);
lines(['$ dbt build --target ci','FAIL 1 accepted_values_stg_listings_city ... [FAIL 1]','SKIP relation ci.fct_bookings ... [SKIP]','SKIP relation ci.city_revenue ... [SKIP]','...','Done. PASS=12 WARN=0 ERROR=1 SKIP=8 NO-OP=0 REUSED=0 TOTAL=21'],100,t+65,38,62);
const gy=1900,s=0.55,head=gy-790*s;
person(250,gy,{s,mood:'unsure',look:1});
cBubble('ruff cannot see this. pytest cannot see this. dbt build can.',920,1600,{to:[300,head+20],size:48,maxW:560});
cLabel('an',250-60*s,gy-380*s,{side:'left'});
signature();
