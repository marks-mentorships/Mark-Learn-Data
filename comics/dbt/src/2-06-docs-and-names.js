// size: 1500x2000
// out: comics/dbt/images/2-06-docs-and-names.png
// kit: tools/comic-kit.js
// Reader gets: dbt draws the map of the project for you, and the name prefixes stg, int, fct and dim say what each model is.
cCaption('dbt draws the map. the names tell you what each box is.',130,{size:62,maxW:1100});
lines(['dbt docs generate','dbt docs serve'],750,310,42,50,'middle');
frame(20,400,1460,560,'browser','dbt docs');
const box=(n,x,w,y)=>{rect(x,y,w,90,{strokeWidth:2.6});text(n,x+w/2,y+57,38);};
highlight(1145,664,330,128);
const rows=[540,683,830];
['users','bookings','payments'].forEach((n,i)=>{const y=rows[i];
  box('raw_'+n,35,280,y); box('stg__'+n,365,290,y);
  arrow([[318,y+45],[340,y+44],[361,y+45]],{strokeWidth:2.6});});
box('int_booking_payments',705,410,rows[2]);
arrow([[658,rows[2]+45],[680,rows[2]+44],[701,rows[2]+45]],{strokeWidth:2.6});
box('dim_users',1165,290,rows[0]); box('fct_bookings',1165,290,rows[1]);
arrow([[658,585],[910,584],[1161,585]],{strokeWidth:2.6});
arrow([[658,612],[900,680],[1141,715]],{strokeWidth:2.6});
arrow([[658,728],[900,729],[1141,733]],{strokeWidth:2.6});
arrow([[1030,826],[1090,770],[1141,752]],{strokeWidth:2.6});
[['stg__','one per raw table'],['int_','a step in between'],['fct_','things that happen: bookings'],['dim_','things that exist: users']].forEach(([p,n],i)=>{text(p,300,1025+i*52,40,'start');text(n,470,1025+i*52,40,'start');});
const gy=1900,s=0.4,head=gy-790*s;
person(270,gy,{s,pose:'think',mood:'neutral',look:1});
person(1200,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('linh',270-70*s,gy-380*s,{side:'left'}); cLabel('an',1200+70*s,gy-380*s);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('so this box is my bookings number?',370,1360,{to:[275,head],size:44,maxW:430});
cBubble('yes. and you can see everything it comes from.',1085,1360,{to:[1195,head],size:44,maxW:450});
signature();
