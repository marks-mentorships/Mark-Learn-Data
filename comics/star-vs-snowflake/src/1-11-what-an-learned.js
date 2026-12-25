// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: a star keeps each dimension in one flat table, a snowflake normalizes it into several. Start with a star and split only with a reason.
text('what an learned',W/2,200,96);
[['both hold the same bookings.','count the steps to the country.'],['a split saves little space,','and many questions need more joins.'],['split when the city needs a row','of its own, like for a target.']].forEach((ls,i)=>{
  const y=370+i*205;ell(170,y+18,110,110,{strokeWidth:3.4});text(String(i+1),170,y+40,64);lines(ls,275,y,58,74);});
rect(70,1010,930,640,{strokeWidth:3.4});highlight(108,1046,378,74);
text('in one breath:',125,1100,54,'start');
lines(['a star schema keeps each','dimension in one flat table, a','snowflake schema splits it into','several, so start with a star and','split only with a reason.'],125,1220,52,86);
const gy=1870,s=0.88;
person(1240,gy,{s,look:-1,mood:'happy'});
cLabel('an',1165,gy-90,{side:'left',size:46});
signature();
