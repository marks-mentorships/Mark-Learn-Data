// size: 1500x2000
// out: comics/dbt/images/3-05-merge.png
// kit: tools/comic-kit.js
// Reader gets: with a unique key and the merge strategy, a changed booking updates its row instead of being added as a second row.
cCaption('mai pays for booking 44.\nit must change, not appear twice.',170);
text('the change arrives',750,350,40,'middle',GREY);
rect(520,375,460,80,{strokeWidth:2.8});text('44  paid  2020-01-07',750,430,44);
// only insert
text('only insert',360,560,50);
rect(110,590,500,160,{strokeWidth:2.8});line(110,670,610,670,{strokeWidth:2});
text('44  pending  2020-01-04',360,645,40);text('44  paid  2020-01-07',360,725,40);
line(85,570,635,780,{strokeWidth:4});line(635,570,85,780,{strokeWidth:4});
// merge
text('merge',1090,560,50);
rect(860,630,460,80,{strokeWidth:2.8});text('44  paid  2020-01-07',1090,685,42);
curve([[1340,680],[1365,710],[1420,620]],{strokeWidth:4});
arrow([[990,430],[1220,460],[1240,540],[1200,620]],{stroke:BLUE,strokeWidth:3.4});
highlight(262,1053,500,60);
frame(150,830,1200,440,'editor');
lines(['{{ config(',"    materialized='incremental',","    unique_key='booking_id',","    incremental_strategy='merge'",') }}'],200,965,44,64);
const gy=1890,s=0.55,head=gy-790*s;
person(1180,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('same booking_id? update it. new booking_id? add it.',640,1480,{to:[1165,head],size:48,maxW:560});
cLabel('an',1180+70*s,gy-380*s);
signature();
