// size: 1500x2000
// out: comics/dbt/images/3-04-incremental.png
// kit: tools/comic-kit.js
// Reader gets: an incremental model builds everything the first time and after that adds only the rows that are newer than what it already has.
cCaption('rebuilding 100M rows for 10,000\nnew ones? an adds only what\u2019s new.',150,{size:62});
frame(80,300,1340,560,'editor','fct_booking_events.sql');
lines(["{{ config(materialized='incremental') }}",'select booking_id, status, updated_at, ...',"from {{ ref('stg__bookings') }}",'{% if is_incremental() %}','where updated_at >','  (select max(updated_at) from {{ this }})','{% endif %}'],130,430,42,64);
// table already there, and the new row
text('already there',330,950,42);
rect(150,975,360,300,{strokeWidth:2.8});
[1,2,3,4].forEach(i=>line(150,975+i*60,510,975+i*60,{strokeWidth:1.8,stroke:GREY}));
['42','43','44','45','46'].forEach((v,i)=>text(v,330,1018+i*60,42));
highlight(108,1283,444,66);
rect(120,1285,420,62,{strokeWidth:2.8});
text('47  paid  2020-01-06',330,1330,38);
arrow([[640,1010],[660,1180],[620,1280],[565,1315]],{stroke:BLUE,strokeWidth:3.4});
text('new row',665,1000,40,'middle',GREY);
text('first run: all rows',1110,960,40,'middle',GREY);
text('next runs: only newer rows',1110,1020,40,'middle',GREY);
text('{{ this }} = this table',1110,1080,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(760,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1270,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('so the warehouse doesn\u2019t start from zero each night?',360,1560,{to:[715,head+20],size:44,maxW:420});
cBubble('no. it asks: what is newer than my last row?',1110,1270,{to:[1265,head],size:44,maxW:400});
cLabel('tuan',760+70*s,gy-300*s);
cLabel('an',1270+70*s,gy-300*s);
signature();
