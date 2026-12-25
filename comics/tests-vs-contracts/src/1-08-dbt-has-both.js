// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-08-dbt-has-both.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a dbt model contract stops the build when columns or types differ, and dbt data tests look at the rows after the build. the contract guards the tables that dbt builds, not the table of the app.
cCaption('dbt has both. but its contract\nonly guards the tables that an builds.',130,{size:64});
text('dbt: a tool that builds tables from SQL. it calls each one a model.',W/2,305,40,'middle',GREY);
const ys=[360,520,730,900,1110],xs=[60,370,905,1440];
rect(60,360,1380,750,{strokeWidth:3});
ys.slice(1,4).forEach((y,i)=>line(60,y,1440,y,{strokeWidth:i?2:3}));xs.slice(1,3).forEach(x=>line(x,360,x,1110,{strokeWidth:2}));
lines(['amount_vnd','becomes','price_vnd'],85,400,38,45,'start',GREY);
text('if an renames it',637,425,46);text('in the SQL of the model',637,482,42);
text('if tuan renames it',1172,425,46);text('in the app',1172,482,42);
[['1','model','contract',610],['2','build','',815],['3','data','tests',990]].forEach(([n,a,b,y])=>{
  ell(115,y,62,62,{strokeWidth:2.6});text(n,115,y+14,40);
  text(a,162,b?y:y+16,44,'start');if(b)text(b,162,y+54,44,'start');});
kCross(425,605,1);text('fails',470,622,48,'start');text('amount_vnd is missing',400,690,42,'start');
highlight(990,574,185,66);
kTick(957,605,1);text('passes',1005,622,48,'start');text('the column is still there',932,690,42,'start');
kCross(425,785,1);text('no build',470,802,48,'start');text('the old table stays',400,865,42,'start');
kTick(957,785,1);text('50 rows built',1005,802,48,'start');
text('skipped',470,1000,48,'start',GREY);text('nothing new to test',400,1066,38,'start',GREY);
kCross(957,965,1);text('not_null fails: 2 rows',1005,981,42,'start');
kTick(957,1052,1);text('unique passes',1005,1068,42,'start');
text('not_null: no empty price.  unique: no id twice.',W/2,1180,40,'middle',GREY);
const gy=1830,s=0.68;
person(230,gy,{s,look:1,mood:'neutral'});cLabel('an',290,gy-150);
cBubble('the column was still there. only the two new prices were empty.',900,1470,{to:[310,1385],size:48,maxW:600});
text('run on 50 bookings, with a made-up rename',60,H-50,38,'start',GREY);
signature();
