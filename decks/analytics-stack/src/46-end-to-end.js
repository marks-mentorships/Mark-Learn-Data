// size: 2000x1125
// out: decks/analytics-stack/images/46-end-to-end.png
// Reader gets: in one real stack, raw files land in S3 (the data lake), get loaded into Redshift and modeled with dbt, then feed a model, dashboards and notebooks; Airflow runs every step and Hightouch sends data back.
text('end to end: one real stack',1000,100,80);
[['sources',185],['ingest',500],['lake',810],['load',1115],['warehouse',1460],['use',1842]].forEach(([h,x])=>text(h,x,170,38,'middle',GREY));
const DASH={strokeWidth:2.4,strokeLineDash:[14,12]};

// lake: the point of the slide, so the swipe goes behind it first
highlight(652,432,316,440);
cyl(670,440,280,420);
text('S3',810,590,72); text('data lake',810,640,42);
['dt=2026-12-19','dt=2026-12-20','dt=2026-12-21'].forEach((d,i)=>text(d,810,705+i*47,38,'middle',GREY));

// sources
const SRC=['marketing APIs','ops APIs','partner files','partner email','web events','RDS tables'];
const sy=i=>340+i*98, sc=i=>sy(i)+37;
SRC.forEach((n,i)=>{rect(40,sy(i),290,74,{strokeWidth:2.8});text(n,185,sy(i)+50,38);});

// ingest: two python jobs
const job=(cy,a,b)=>{rect(388,cy-55,224,110,{strokeWidth:2.8});text(a,500,cy-10,38);text(b,500,cy+35,38);};
job(sc(1),'apis','processor'); job(sc(3),'email','processor');
arrow([[332,sc(1)],[360,sc(1)-4],[384,sc(1)]],{strokeWidth:2.4});
arrow([[332,sc(3)],[360,sc(3)-4],[384,sc(3)]],{strokeWidth:2.4});
arrow([[614,sc(1)],[645,sc(1)+30],[666,540]],{strokeWidth:2.4});
arrow([[614,sc(3)],[642,sc(3)+2],[666,680]],{strokeWidth:2.4});
arrow([[332,sc(2)],[500,sc(2)+4],[666,610]],{strokeWidth:2.4});

// load
rect(1020,470,190,80,{strokeWidth:2.8}); text('airbyte',1115,522,40);
rect(1020,650,190,80,{strokeWidth:2.8}); text('COPY',1115,702,40);
arrow([[952,560],[985,535],[1016,515]],{strokeWidth:2.4});
arrow([[952,720],[985,705],[1016,692]],{strokeWidth:2.4});

// direct paths that skip the lake
arrow([[332,sc(0)],[700,385],[955,412],[1018,488]],DASH);
text('skip S3',720,362,38,'middle',GREY);
arrow([[332,sc(4)],[620,890],[1000,905],[1266,830]],DASH);
arrow([[332,sc(5)],[650,950],[1050,950],[1266,870]],DASH);
text('skip S3',1110,835,38,'middle',GREY);

// warehouse + transform
rect(1270,330,380,570,{strokeWidth:3});
text('redshift',1460,392,50);
rect(1296,420,268,62,{strokeWidth:2.6}); text('raw schemas',1430,463,38);
const M=['stg','int','marts'];
M.forEach((m,i)=>{const y=525+i*100;rect(1306,y,190,60,{strokeWidth:2.6});text(m,1401,y+42,38);});
[[484,523],[587,623],[687,723]].forEach(([a,b])=>arrow([[1401,a],[1407,(a+b)/2],[1401,b]],{strokeWidth:2.2}));
curve([[1512,528],[1528,535],[1528,650],[1542,655],[1528,662],[1528,778],[1512,785]],{strokeWidth:2.2});
text('dbt',1556,668,40,'start');
text('CI/CD on every PR',1460,858,38);
arrow([[1212,510],[1240,512],[1266,520]],{strokeWidth:2.4});
arrow([[1212,690],[1240,688],[1266,660]],{strokeWidth:2.4});

// use
[['bidding model',458],['Mode BI',598],['Hex notebooks',738]].forEach(([n,y])=>{
  rect(1700,y-38,288,76,{strokeWidth:2.8}); text(n,1844,y+12,38);
  arrow([[1652,y],[1676,y-3],[1696,y]],{strokeWidth:2.4});});

// reverse ETL: the one blue loop, warehouse back to the ad tools
rect(870,200,260,105,{strokeWidth:2.8}); text('hightouch',1000,245,40); text('reverse ETL',1000,290,38,'middle',GREY);
arrow([[1460,326],[1400,262],[1134,252]],{stroke:BLUE,strokeWidth:2.8});
arrow([[866,252],[480,262],[190,336]],{stroke:BLUE,strokeWidth:2.8});

// orchestration under everything
arrow([[420,1020],[1030,1014],[1640,1020]],{strokeWidth:3});
[500,810,1115,1460].forEach(x=>line(x,1000,x,1036,{strokeWidth:2.2}));
text('airflow on MWAA: runs every step on a schedule',1030,1085,38);
signature();
