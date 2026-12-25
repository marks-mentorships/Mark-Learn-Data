// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-07-for-the-reader.png
// kit: tools/comic-kit.js
// Reader gets: in the star every fact about the home is a column of one table. In the snowflake the reader must know the path from home to city to country.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.34,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svTick=(x,y,k=1)=>{curve([[x,y],[x+14*k,y+20*k],[x+22*k,y+26*k]],{strokeWidth:5});curve([[x+22*k,y+26*k],[x+40*k,y-8*k],[x+68*k,y-34*k]],{strokeWidth:5});};
const svCross=(x,y,r=22)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x+r,y-r,x-r,y+r,{strokeWidth:5});};
cCaption('bao builds a report and looks for \u201ccountry\u201d.',130,{size:62,maxW:900});
const table=(x,y,n,cols)=>{line(x,y-26,x+34,y-26,{strokeWidth:4});line(x,y-26,x+17,y-4,{strokeWidth:4});line(x+34,y-26,x+17,y-4,{strokeWidth:4});
  text(n,x+55,y,50,'start');cols.forEach((c,i)=>text(c,x+95,y+72+i*68,48,'start',c==='country_name'?INK:GREY));};
frame(60,290,660,950,'browser','star');frame(780,290,660,950,'browser','snowflake');
highlight(180,742,340,66);
table(100,440,'dim_listing',['title','room_type','city_name','region','country_name']);svTick(560,768);
table(820,440,'dim_listing',['title','room_type','city_id']);
table(820,740,'dim_city',['city_name','region','country_code']);
table(820,1040,'dim_country',['country_code','country_name']);svTick(1290,1165);
arrow([[1075,634],[1190,636],[1205,700],[1160,726],[1080,726]],{strokeWidth:3});
arrow([[1250,934],[1330,938],[1345,1000],[1300,1026],[1185,1026]],{strokeWidth:3});
const gy=1900,s=0.7,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
cBubble('on the left i open one table. on the right i must know the way.',890,1530,{to:[295,head+80],size:52,maxW:640});
cLabel('bao, sales',300,gy-150,{size:46});
signature();
