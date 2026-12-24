// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-03-the-star.png
// kit: tools/comic-kit.js
// Reader gets: in a star schema every dimension is one flat table. The home carries its city, region and country on its own row, so one join is enough.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.34,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
cCaption('the star: one row about the home already knows the country.',130,{size:62,maxW:1200});
// the fact row
text('fct_bookings',90,365,48,'start');text('what happened',800,365,42,'end',GREY);
rect(90,390,710,150,{strokeWidth:3});line(90,462,800,462,{strokeWidth:2.4});
[['booking_id','42',300],['listing_id','8',500],['amount_vnd','3,000,000',780]].forEach(([h,v,x])=>{text(h,x,443,40,'end',GREY);text(v,x,518,48,'end');});
// the house
svHouse(560,900,820,640,240);highlight(580,1217,780,305);
text('dim_listing',970,850,56);
[['listing_id','8'],['title','Train Street Flat'],['room_type','entire home'],['city_name','Hanoi'],['region','North'],['country_name','Vietnam']].forEach(([k,v],i)=>{
  const y=975+i*100;text(k,605,y,46,'start',GREY);text(v,1335,y,58,'end');if(i<5)line(585,y+32,1355,y+32,{strokeWidth:1.4,stroke:GREY,roughness:0.6});});
arrow([[480,545],[520,650],[660,720],[780,760]],{strokeWidth:4});text('one join',380,690,58);
text('a listing is a home on the site.',970,1605,42,'middle',GREY);text('dim: a dimension, it describes the home.',970,1661,42,'middle',GREY);
const gy=1880,s=0.78,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});cLabel('an',300,gy-150);
cBubble('one step, and i know the country.',270,980,{to:[232,head-8],size:50,maxW:330});
signature();
