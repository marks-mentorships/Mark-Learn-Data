// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-09-a-good-reason.png
// kit: tools/comic-kit.js
// Reader gets: a target per city has a higher grain than a table with one row per home. It needs a table with one row per city, so here the split earns its place.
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
cCaption('then linh sets a target per city. what can it join to?',130,{size:62,maxW:1200});
text('fct_targets',340,330,48,'start');text('a made-up target',1160,330,42,'end',GREY);
rect(340,355,820,150,{strokeWidth:3.2});line(340,428,1160,428,{strokeWidth:2.4});
text('city_name',370,408,40,'start',GREY);text('month',610,408,40,'start',GREY);text('target_vnd',1130,408,40,'end',GREY);
text('Hanoi',370,484,50,'start');text('2020-07',610,484,50,'start');text('60,000,000',1130,484,50,'end');
line(750,620,750,1270,{strokeWidth:2,stroke:GREY});
// star: seven homes in Hanoi
text('star: one row per home',370,690,48);
[[1,95,800],[2,285,800],[4,475,800],[6,95,960],[8,285,960],[18,475,960],[23,285,1120]].forEach(([id,x,y])=>{svHouse(x+10,y,130,82,52);text(String(id),x+75,y+58,50);});
arrow([[480,515],[440,560],[400,610],[385,635]],{strokeWidth:4});
text('7 homes, 7 times the target',370,1275,46);text('420,000,000',370,1345,46);svCross(565,1330,22);
// snowflake: one city
text('snowflake: one row per city',1110,690,48);
arrow([[1010,515],[1060,560],[1100,610],[1115,635]],{strokeWidth:4});
svHouse(810,1000,130,90,56);line(942,1045,980,1045);svFlag(1310,1000,130,90,80);line(1262,1045,1308,1045);
svCity(982,900,280,210,150);highlight(1000,945,244,90);text('Hanoi',1122,1012,72);
text('1 city, once',1120,1275,46);text('60,000,000',1120,1345,46);svTick(1290,1330);
const gy=1890,s=0.56,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});cLabel('linh',285,gy-190*s);
cBubble('i set it for the city, not for each home. so the city needs its own row.',860,1630,{to:[285,head+50],size:48,maxW:660});
signature();
