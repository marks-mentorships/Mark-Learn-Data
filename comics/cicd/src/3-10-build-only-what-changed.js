// size: 1500x2000
// out: comics/cicd/images/3-10-build-only-what-changed.png
// kit: tools/comic-kit.js
// Reader gets: with a saved copy of production's manifest, dbt builds only the changed model and reads the rest from production.
cCaption('imagine 300 models, and one of them changed. CI does not have to build them all.',120,{size:60,maxW:1400});
text('prod',70,385,46,'start');
[[230,'stg_bookings'],[640,'fct_bookings'],[1050,'city_revenue']].forEach(([x,n])=>{rect(x,320,340,100);text(n,x+170,384,42);});
arrow([[575,370],[605,367],[635,370]]);arrow([[985,370],[1015,367],[1045,370]]);
text('pr_12',70,625,46,'start');
rect(1050,560,340,100);text('city_revenue',1220,624,42);
arrow([[810,430],[900,550],[1040,605]],{stroke:BLUE,strokeWidth:4});
line(1220,662,1220,700,{strokeWidth:2.4});ell(1220,705,20,20,{fill:INK,fillStyle:'solid'});
rect(890,715,540,80,{strokeWidth:2.4});text('sum(nights) as paid_nights,',1160,768,40);
const t=frame(60,840,1380,580,'terminal','stays');
highlight(300,t+82,270,52);
lines(['$ DBT_SCHEMA=pr_12 dbt build --target ci \\','    --select state:modified+ --defer --state ../prod-state'],100,t+58,38,58);
const note310=(x,y,tx,a)=>{line(x,t+138,tx,y-40,{stroke:GREY,strokeWidth:2.4});a.forEach((l,i)=>text(l,tx,y+i*44,38,'middle',GREY));};
note310(430,t+220,340,['what changed,','and all after it']);
note310(645,t+220,720,['read the rest','from prod']);
note310(955,t+220,1150,['saved from the last','production build']);
lines(['OK created sql table model pr_12.city_revenue ... [OK 4]','PASS not_null_city_revenue_city ... [PASS]','PASS unique_city_revenue_city ... [PASS]','Done. PASS=3 WARN=0 ERROR=0 SKIP=0 NO-OP=0 REUSED=0 TOTAL=3'],100,t+340,38,50);
const gy=1855,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
cBubble('3 of 22. and pull request 12 is green.',700,1575,{to:[215,head+10],size:46,maxW:520});
cLabel('an',170+60*s,gy-380*s);
cCaption('new bad rows change no file.\nso run the full build on a schedule too.',1885,{size:40,color:GREY,x:680});
signature();
