// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-02-not-the-product.png
// kit: tools/comic-kit.js
// Reader gets: a snowflake schema is a shape of tables, not the product Snowflake. You can build a star or a snowflake in almost any warehouse.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.34,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
cCaption('linh hears \u201csnowflake\u201d and thinks of the product. it is only the same word.',130,{size:62,maxW:1250});
const star=(cx,cy,r)=>svPoly(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*0.42:r;return [cx+Math.cos(a)*q,cy+Math.sin(a)*q];}),{strokeWidth:4});
const flake=(cx,cy,r)=>[0,60,120,180,240,300].forEach(d=>{const a=(d-90)*Math.PI/180;line(cx,cy,cx+Math.cos(a)*r,cy+Math.sin(a)*r,{strokeWidth:4});
  [-1,1].forEach(k=>{const b=a+k*0.8;line(cx+Math.cos(a)*r*0.58,cy+Math.sin(a)*r*0.58,cx+Math.cos(a)*r*0.58+Math.cos(b)*r*0.34,cy+Math.sin(a)*r*0.58+Math.sin(b)*r*0.34,{strokeWidth:3.4});});});
highlight(176,558,348,84);
[[70,'Snowflake'],[870,'any other']].forEach(([x,n])=>{cyl(x,370,560,840,{strokeWidth:4});text(n,x+280,620,68);text('warehouse',x+280,685,48,'middle',GREY);
  star(x+145,875,105);text('a star',x+145,1050,46);flake(x+390,875,105);text('a snowflake',x+390,1050,46);});
const gy=1880,s=0.66,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});cLabel('linh',295,gy-190*s);
cBubble('so i can build a star in Snowflake, or a snowflake somewhere else.',880,1480,{to:[300,head+80],size:52,maxW:720});
cCaption('the shape already had this name in 2008. the company started in 2012.',1745,{size:42,maxW:860,x:900,color:GREY});
signature();
