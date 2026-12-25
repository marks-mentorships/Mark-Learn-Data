// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-08-when-a-region-changes.png
// kit: tools/comic-kit.js
// Reader gets: when a region changes, one row changes in the snowflake and one row per home in the star. A nightly job usually writes the star again, so nobody edits the copies by hand.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.035);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.34,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
cCaption('what if linh moves Da Lat from Central to South?',130,{size:62,maxW:900});
const sign=(x,y,w,name,sz)=>{text(name,x+w/2,y+58,sz);text('Central',x+w/2,y+122,44,'middle',GREY);line(x+w/2-82,y+108,x+w/2+82,y+104,{strokeWidth:4});text('South',x+w/2,y+192,58);};
text('in the snowflake',80,430,58,'start');text('1 row changes',80,505,50,'start');
svCity(940,470,400,225,140);sign(940,470,400,'Da Lat',54);
person(720,740,{s:0.5,pose:'point',look:1,mood:'happy',to:[930,560]});cLabel('tuan',675,650,{side:'left',size:44});
line(80,800,1420,800,{strokeWidth:2,stroke:GREY});
text('in the star',80,890,58,'start');text('3 rows change',80,965,50,'start');
[[50,'Garden House'],[550,'Pine Hill Lodge'],[1050,'Flower Valley Home']].forEach(([x,n])=>{svHouse(x,1120,400,225,115);sign(x,1120,400,n,38);});
rect(480,1440,540,130,{strokeWidth:3.4});highlight(625,1470,365,72);text('the nightly job',808,1524,50);
curve([[570,1465],[525,1480],[520,1530],[570,1548]],{strokeWidth:3.4});curve([[570,1465],[552,1490],[552,1525],[570,1548]],{strokeWidth:3.4});
arrow([[470,1505],[320,1490],[252,1440],[250,1362]],{strokeWidth:4});arrow([[750,1436],[752,1400],[750,1362]],{strokeWidth:4});arrow([[1030,1505],[1180,1490],[1248,1440],[1250,1362]],{strokeWidth:4});
const gy=1895,s=0.44,head=gy-790*s;
person(1140,gy,{s,look:-1,mood:'happy'});cLabel('an',1180,gy-110,{size:44});
cBubble('it usually writes the whole table again. i change nothing by hand.',540,1768,{to:[1095,head+45],size:48,maxW:700});
signature();
