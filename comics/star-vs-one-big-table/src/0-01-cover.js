// size: 1500x2000
// out: comics/star-vs-one-big-table/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: star schema vs one big table: keep each home once and join it when you ask, or write it on every booking.
text('star schema',W/2,220,128);text('vs one big table',W/2,370,128);
highlight(150,446,1200,84);text('join when you ask, or write it on every row?',W/2,506,54);
obStar(480,960,1.2,['bookings','home','guest','day'],52);
person(1180,1425,{s:0.82,mood:'happy',look:-1});
// the wide sheet: the same words, on every booking, and it runs off the page
const y0=1432,xs=[70,330,560,850,1090,1400],hs=['booking','home','city','guest','day'];
rect(70,y0,W,330,{strokeWidth:3.6});line(70,y0+90,W+60,y0+90,{strokeWidth:2.6});
xs.slice(1).forEach(x=>line(x,y0,x,y0+330,{strokeWidth:1.8,stroke:GREY,roughness:0.6}));
hs.forEach((h,i)=>text(h,(xs[i]+xs[i+1])/2,y0+62,48));
[0,1,2].forEach(j=>{const y=y0+145+j*76;[0,1,3,4].forEach(i=>line(xs[i]+34,y-12,xs[i+1]-50-((i+j)%3)*22,y-12,{strokeWidth:2.4}));text('Hanoi',705,y,50);line(xs[5]+30,y-12,W+60,y-12,{strokeWidth:2.4});});
signature();
