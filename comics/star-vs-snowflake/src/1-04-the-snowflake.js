// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-04-the-snowflake.png
// kit: tools/comic-kit.js
// Reader gets: a snowflake schema normalizes a dimension, up to third normal form (3NF). The home points to a city, the city points to a country, and that takes three joins.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.2,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
cCaption('the snowflake: the home points to a city, the city to a country.',130,{size:62,maxW:1250});
const card=(x,y,w,rows)=>rows.forEach(([k,v,key],i)=>{const b=y+58+i*72;text(k,x+22,b,40,'start',GREY);text(v,x+w-22,b,48,'end');});
rect(70,330,440,190,{strokeWidth:3});text('fct_bookings',290,390,46);line(70,412,510,412,{strokeWidth:2.4});
text('listing_id',92,482,40,'start',GREY);text('8',488,482,48,'end');
svHouse(370,740,560,232,130);text('dim_listing',650,715,44);
card(370,740,560,[['listing_id','8'],['title','Train Street Flat'],['city_id','1']]);
svCity(650,1150,520,300,120);text('dim_city',1240,1140,46,'start');
card(650,1150,520,[['city_id','1'],['city_name','Hanoi'],['region','North'],['country_code','VN']]);
svFlag(910,1630,540,160,110);text('dim_country',1450,1602,42,'end');highlight(925,1706,510,70);
card(910,1630,540,[['country_code','VN'],['country_name','Vietnam']]);
arrow([[300,525],[305,600],[380,665],[455,690]],{strokeWidth:4});arrow([[935,935],[1030,950],[1060,1000],[1065,1068]],{strokeWidth:4});arrow([[1175,1420],[1260,1430],[1295,1480],[1290,1545]],{strokeWidth:4});
[[215,625,1],[1090,900,2],[1370,1440,3]].forEach(([x,y,n])=>{ell(x,y,84,84,{strokeWidth:3.4});text(String(n),x,y+20,56);});
const gy=1880,s=0.62,head=gy-790*s;
person(200,gy,{s,look:1,mood:'happy'});cLabel('tuan',255,gy-150);
cBubble('i write Hanoi only once.',300,1165,{to:[208,head-8],size:46,maxW:370});
text('normalized: city and country move out',480,1880,42,'start',GREY);
signature();
