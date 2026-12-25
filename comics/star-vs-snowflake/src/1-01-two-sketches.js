// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-01-two-sketches.png
// kit: tools/comic-kit.js
// Reader gets: a schema is the plan of your tables. A star schema and a snowflake schema put the same facts in the middle and differ in how they describe a home.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.12,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
cCaption('linh wants revenue by country. tuan and an draw two plans.',130,{size:62,maxW:1200});
const paper=(x,name)=>{rect(x,290,640,770,{strokeWidth:3.2});rect(x+260,268,120,44,{fill:'#eee',fillStyle:'solid',strokeWidth:2,roughness:2});
  text(name,x+320,390,58);ell(x+320,495,250,120,{fill:'#fff',fillStyle:'solid'});text('bookings',x+320,509,46);
  line(x+168,495,x+192,495);line(x+448,495,x+492,495);rect(x+22,460,146,70);text('guests',x+95,508,40);rect(x+492,460,122,70);text('days',x+553,508,40);};
paper(80,'snowflake schema');paper(780,'star schema');
// tuan: three small tables
line(400,556,400,592);svHouse(290,648,220,76,56);text('home',400,701,46);
line(400,726,400,752);svCity(290,808,220,76,62);text('city',400,861,46);
line(400,886,400,966);svFlag(290,968,220,72,58);text('country',400,1019,46);
// an: one wide table
line(1100,556,1100,622);svHouse(930,750,340,265,128);highlight(944,764,312,237);
['home','city','country'].forEach((l,i)=>text(l,1100,818+i*78,54));
const gy=1880,s=0.52,head=gy-790*s;
person(190,gy,{s,mood:'happy',look:1});person(750,gy,{s,mood:'unsure',look:1});person(1300,gy,{s,mood:'happy',look:-1});
cBubble('three small tables.',290,1235,{to:[195,head-6],size:46,maxW:300});
cBubble('which one do we build?',750,1235,{to:[750,head-6],size:46,maxW:300});
cBubble('one wide table.',1210,1235,{to:[1295,head-6],size:46,maxW:300});
text('tuan, engineer',190,1945,42);text('linh, founder',750,1945,42);
cLabel('an, analyst',1250,1780,{side:'left',size:42});
signature();
