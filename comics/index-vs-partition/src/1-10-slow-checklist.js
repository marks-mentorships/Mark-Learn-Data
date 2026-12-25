// size: 1500x2000
// out: comics/index-vs-partition/images/1-10-slow-checklist.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: an index when an app looks for a few rows, a partition when a big warehouse table is asked by date, clustering when it is asked by city or guest. Still slow? Fewer columns, a filter on the partition or cluster column, a join that multiplies rows, a summary table, and a bigger engine last.
cCaption('what do people filter on? that picks the tool.',150,{size:60,maxW:1440});
const card=(y,name,when,cost,draw)=>{rect(60,y,1380,280,{strokeWidth:3});draw(y);
  text(name,480,y+70,60,'start');text('take this when',800,y+68,40,'start',GREY);
  when.forEach((l,i)=>text(l,480,y+136+i*52,46,'start'));text(cost,480,y+250,40,'start');};
const box=(y,o)=>cabinet(170,y+30,250,220,1,4,Object.assign({sw:2.4,gap:12,size:34,knob:false},o));
highlight(290,1158,920,66);
card(240,'index',['an app looks for a few rows:','one guest, one booking.'],'price: each new row takes longer to add.',y=>{box(y,{open:[3]});
  rect(80,y+40,64,90,{strokeWidth:2.6});[60,78,96,113].forEach(d=>line(92,y+d,132,y+d,{strokeWidth:2}));arrow([[112,y+134],[108,y+165],[130,y+180],[168,y+180]],{strokeWidth:3});});
card(543,'partition',['a warehouse table is big, and','people ask by date.'],'price: each piece must stay big.',y=>{box(y,{open:[2]});['j','f','m','a'].forEach((l,i)=>text(l,140,y+78+i*52,40));
  lines(['in Snowflake:','cluster by','date instead'],1150,y+136,38,48,'start',GREY);});
card(846,'cluster',['a warehouse table is big, and','people ask by city or by guest.'],'price: keeping the order can cost money.',y=>{box(y,{open:[3]});['a a','a b','c c','d d'].forEach((l,i)=>text(l,125,y+78+i*52,38));});
text('a small table? take none of the three.',750,1205,50);
text('still slow in the warehouse? in this order:',420,1310,46,'start');
[['ask for fewer columns'],['filter on the partition or cluster column'],['find the join that multiplies rows'],['build a summary table'],['a bigger engine, last']].forEach(([t],i)=>{const y=1385+i*88;
  ell(460,y-14,64,62,{strokeWidth:3});text(String(i+1),460,y+2,44);text(t,520,y+2,48,'start');});
const gy=1880,s=0.72;
person(220,gy,{s,mood:'happy',look:1});cLabel('an',270,1800);
signature();
