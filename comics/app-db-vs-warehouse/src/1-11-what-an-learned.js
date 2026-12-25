// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the app reads and writes whole rows, reports read a few columns of many rows. Row stores and column stores are each built for one of the two.
text('what an learned',W/2,200,96);
[['the app wants one whole booking.','a report wants one column of them all.'],['whole rows are quick to find','and quick to write.'],['strips are quick to add up,','and they pack small.']].forEach((ls,i)=>{
  const y=370+i*205;ell(170,y+18,110,110,{strokeWidth:3.4});text(String(i+1),170,y+40,64);lines(ls,280,y,60,76);});
highlight(528,988,352,74);
rect(480,950,960,710,{strokeWidth:3.4});
text('in one breath:',540,1040,52,'start');
lines(['app databases do many small','reads and writes of whole rows','(OLTP), so most store rows, and','warehouses do a few big reads','of some columns (OLAP), so','most store columns.'],540,1160,52,86);
const gy=1860,s=0.88;
person(230,gy,{s,look:1,mood:'happy'});
cLabel('an',300,gy-90,{size:46});
signature();
