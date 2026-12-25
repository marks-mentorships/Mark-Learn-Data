// size: 1500x2000
// out: comics/star-vs-snowflake/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: a star schema and a snowflake schema hold the same bookings. In the star the country is one step away, in the snowflake it is three.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.34,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
text('star vs snowflake schema',W/2,210,104);
text('same bookings. how many steps to the country?',W/2,320,54);
// star
const cx=455,cy=880,ro=360,ri=155,a0=-Math.PI/2;
svPoly(Array.from({length:10},(_,i)=>{const a=a0+i*Math.PI/5,r=i%2?ri:ro;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];}),{strokeWidth:4});
text('bookings',cx,cy+16,56);
svHouse(870,690,330,250,120);highlight(884,704,302,222);
['home','city','country'].forEach((l,i)=>text(l,1035,752+i*70,54));
line(800,770,866,772,{strokeWidth:4});
text('a star',1035,1020,60);
// snowflake: six arms with twigs, one arm carries the three tables
const sx=1060,sy=1440,arm=(d,r)=>{const a=d*Math.PI/180,p=(t,o=0)=>[sx+Math.cos(a+o)*t,sy+Math.sin(a+o)*t];
  line(...p(90),...p(r),{strokeWidth:4});[0.52,0.78].forEach(f=>[-1,1].forEach(k=>{const [x,y]=p(r*f),b=a+k*0.8;line(x,y,x+Math.cos(b)*75,y+Math.sin(b)*75,{strokeWidth:3.4});}));};
[-60,0,60,120,-120].forEach(d=>arm(d,340));
line(200,sy,sx-90,sy,{strokeWidth:4});
ell(sx,sy,300,200,{fill:'#fff',fillStyle:'solid',strokeWidth:4});text('bookings',sx,sy+16,56);
svHouse(650,1400,170,90,75);text('home',735,1462,52);
svCity(400,1400,170,90,85);text('city',485,1462,52);
svFlag(80,1400,240,90,95);text('country',200,1462,52);
text('a snowflake',400,1590,60);
signature();
