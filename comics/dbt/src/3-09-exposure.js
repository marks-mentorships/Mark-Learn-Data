// size: 1500x2000
// out: comics/dbt/images/3-09-exposure.png
// kit: tools/comic-kit.js
// Reader gets: an exposure tells dbt which dashboard uses which models, so you see who is affected before you change something.
cCaption('hoa\u2019s dashboard reads an\u2019s tables.\nnow dbt knows that too.',170);
frame(100,320,760,650,'editor','_exposures.yml');
lines(['exposures:','  - name: bookings_dashboard','    type: dashboard','    depends_on:',"      - ref('fct_bookings')","      - ref('dim_users')",'    owner:','      name: an'],140,455,40,64);
rect(960,370,390,80,{strokeWidth:2.8});text('fct_bookings',1155,424,42);
rect(960,500,390,80,{strokeWidth:2.8});text('dim_users',1155,554,42);
arrow([[1350,410],[1430,520],[1400,660],[1320,718]]);
arrow([[1155,582],[1150,650],[1160,718]]);
highlight(940,838,430,62);
frame(920,725,480,245,'browser');
text('bookings_dashboard',1155,883,40);
[0,1,2].forEach(i=>rect(1070+i*65,945-(i+1)*12,40,(i+1)*12,{strokeWidth:2}));
const gy=1890,s=0.55,head=gy-790*s;
person(290,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1200,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('last week a column vanished and my chart broke.',420,1210,{to:[295,head],size:46,maxW:460});
cBubble('now i look here first, and warn you before i change it.',1060,1210,{to:[1195,head],size:46,maxW:480});
cLabel('hoa',290-70*s,gy-380*s,{side:'left'});
cLabel('an',1200+70*s,gy-380*s);
signature();
