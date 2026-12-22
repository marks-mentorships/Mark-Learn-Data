// size: 1500x2000
// out: comics/snowflake/images/4-09-forecast.png
// kit: tools/comic-kit.js
// Reader gets: snowflake can train a forecast from SQL on a date column and a number column, and it answers with a range, not one sure value.
cCaption('linh asks what comes next. an trains a model without leaving SQL.',150,{size:60,maxW:1200});
line(110,330,110,800); line(110,800,1420,800);
text('daily order totals (sample data)',140,365,42,'start');
text('1992',130,855,40,'start'); text('1998',1054,855,40);
const pts=[];for(let i=0;i<=28;i++)pts.push([130+i*33,600+[0,-60,30,-40,50,-20,-70,20][i%8]+(i%3)*12]);
const end=pts[pts.length-1];
const band=[[end[0],end[1]],[1400,end[1]-120],[1400,end[1]+120]];
add(rc.polygon(band,O({stroke:'none',fill:VIOLET,fillStyle:'solid'}))).setAttribute('opacity','0.28');
add(rc.polygon(band,O({strokeWidth:2,fill:GREY,fillStyle:'hachure',hachureGap:22,fillWeight:1.4})));
curve(pts,{strokeWidth:3,roughness:0.8});
for(let x=end[0];x<1390;x+=50)line(x,end[1],x+28,end[1],{strokeWidth:4,roughness:0.6});
text('next 14 days',1260,365,42);
arrow([[1255,385],[1220,470],[1220,end[1]-12]],{stroke:BLUE,strokeWidth:3.2});
text('lower and upper bound',1040,770,38,'end'); line(1045,755,1130,695,{strokeWidth:2});
const y0=frame(90,880,1320,320,'editor');
lines(["CREATE SNOWFLAKE.ML.FORECAST WORK.ORDERS_FORECAST(","  INPUT_DATA => TABLE(WORK.DAILY_ORDER_TOTALS),","  TIMESTAMP_COLNAME => 'TS',","  TARGET_COLNAME => 'TOTAL');"],140,y0+60,40,54);
const gy=1890,s=0.45,head=gy-790*s;
person(370,gy,{s,pose:'wave',mood:'happy',look:1});
person(1130,gy,{s,pose:'rest',mood:'neutral',look:-1});
cLabel('linh',325,gy-190,{side:'left'}); cLabel('an',1175,gy-190);
cBubble("so that's what\nwill happen?",300,1335,{to:[368,head],size:44,maxW:440});
cBubble("it's a guess with a range.\nand this is only sample data.",1040,1335,{to:[1128,head],size:44,maxW:720});
signature();
