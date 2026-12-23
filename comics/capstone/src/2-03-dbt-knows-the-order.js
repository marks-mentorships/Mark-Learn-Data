// size: 1500x2000
// out: comics/capstone/images/2-03-dbt-knows-the-order.png
// kit: tools/comic-kit.js
// Reader gets: source() and ref() tell dbt what each model reads, so dbt works out the build order by itself.
cCaption('a model does not write table names by hand. it says what it reads.',140,{size:62});
highlight(50,1265,475,62);
const bx=(n,x,y,w)=>{rect(x,y-40,w,80,{strokeWidth:2.8});text(n,x+w/2,y+13,38);};
const thick={strokeWidth:6}, thin={strokeWidth:2.6};
[['sources',160],['staging',485],['star',835],['mart',1245]].forEach(([n,x])=>text(n,x,375,40,'middle',GREY));
const R=[470,620,770,920];
['listings','city_sheet','users','bookings'].forEach((n,i)=>{bx(n,40,R[i],240);
  bx(['stg_listings','stg_cities','stg_users','stg_bookings'][i],345,R[i],280);
  arrow([[284,R[i]],[312,R[i]-2],[341,R[i]]],i===3?thick:thin);});
bx('dim_listings',690,545,290); bx('dim_users',690,770,290); bx('fct_bookings',690,920,290); bx('dim_dates',690,1070,290);
arrow([[629,470],[655,500],[686,528]],thin); arrow([[629,620],[655,592],[686,562]],thin);
arrow([[629,770],[655,768],[686,770]],thin); arrow([[629,920],[655,918],[686,920]],thick);
bx('mart_daily_revenue',1045,830,400);
arrow([[984,545],[1060,660],[1120,784]],thin);
arrow([[984,920],[1015,880],[1041,848]],thick);
arrow([[984,1070],[1070,990],[1120,876]],thin);
text("{{ source('raw', 'bookings') }}",60,1190,40,'start'); text('a table the pipeline loaded',720,1190,40,'start');
text("{{ ref('stg_bookings') }}",60,1310,40,'start'); text('another model',720,1310,40,'start');
const gy=1880,s=0.55,head=gy-790*s;
person(1240,gy,{s,pose:'point',to:[1390,1390],mood:'happy',look:-1});
cLabel('an',1280,gy-200);
cBubble('nobody has to remember the order now.',560,1620,{to:[1190,head],size:48,maxW:620});
signature();
