// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// Reader gets: start with a star. Split only when something needs its own level, or when a dimension is huge. Then give readers one flat view.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.34,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
cCaption('start with the star. split only when you have a reason.',130,{size:62,maxW:1200});
rect(60,320,1380,420,{strokeWidth:3.4});
svHouse(150,520,290,180,120);['home','city','country'].forEach((l,i)=>text(l,295,570+i*52,44));
highlight(545,350,175,84);text('star',560,415,72,'start');text('start here',1400,410,50,'end');
text('take this when',560,495,44,'start',GREY);
lines(['people and dashboards read the','tables. that is most of the time.'],560,565,50,64);
rect(60,790,1380,680,{strokeWidth:3.4});
svHouse(88,945,122,84,55);text('home',149,1000,38);line(211,987,225,987);svCity(226,945,96,84,62);text('city',274,1000,38);line(323,987,343,987);svFlag(344,945,176,84,70);text('country',432,1000,38);
text('snowflake',560,885,72,'start');text('take this when',560,965,44,'start',GREY);
lines(['a target or a history is kept per city,','not per home. or the table is so huge','that space matters more than speed.'],560,1035,46,64);
// the flat view
curve([[110,1050],[120,1085],[290,1070],[305,1100]],{strokeWidth:3});curve([[500,1050],[490,1085],[320,1070],[305,1100]],{strokeWidth:3});
arrow([[305,1105],[305,1130],[305,1160]],{strokeWidth:4});
rect(170,1280,270,160,{strokeWidth:3,strokeLineDash:[14,10],roughness:0.8});add(rc.polygon([[150,1280],[305,1180],[460,1280]],O({strokeWidth:3,strokeLineDash:[14,10],roughness:0.8})));
['home','city','country'].forEach((l,i)=>text(l,305,1322+i*48,42));
text('and give readers one flat view',560,1335,54,'start');text('view: a saved query that looks like a table',560,1400,40,'start',GREY);
const gy=1905,s=0.48,head=gy-790*s;
person(1130,gy,{s,look:-1,mood:'happy'});cLabel('an',1175,gy-110);
cBubble('either way, readers see one table for the home.',540,1700,{to:[1080,head+50],size:52,maxW:640});
signature();
