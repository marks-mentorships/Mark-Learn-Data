// size: 1500x2000
// out: comics/git-github/images/1-05-three-areas.png
// kit: tools/comic-kit.js
// Reader gets: git add picks changes into the staging area, and git commit saves only what is staged as one snapshot.
const pg=(x,y,w,h)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});

cCaption('a save has two steps: pick what goes in, then save it with a message.',150,{size:62,maxW:1200});
const lift=(from,dy)=>[...svg.children].slice(from).forEach(e=>e.setAttribute('transform',`translate(0 ${dy})`));
const n0=svg.children.length;
highlight(585,745,330,65);
[[60,'working tree','your files'],[540,'staging area','picked for the next commit'],[1020,'repository','saved commits']].forEach(([x,n,d])=>{
  rect(x,710,420,560,{strokeWidth:3});text(n,x+210,795,52);lines(cWrap(d,360,38),x+210,860,38,46,'middle',GREY);});
['bookings_by_city.sql','notes.txt'].forEach((n,i)=>{const y=980+i*140;pg(68,y,404,100);text(n,270,y+63,38);});
rect(565,980,370,100,{strokeLineDash:[12,10],disableMultiStroke:true,stroke:GREY});text('daily_bookings.sql',750,1043,38,'middle',GREY);
line(1080,1030,1380,1030);ell(1230,1030,60,60,{fill:'#fff',fillStyle:'solid'});text('baf7fcd',1230,1110,40);
lines(['Add daily','bookings query'],1230,1165,38,46,'middle');
arrow([[300,700],[500,610],[680,700]],{strokeWidth:3.4});
arrow([[830,700],[1010,610],[1200,700]],{stroke:BLUE,strokeWidth:4});
lines(['git add','daily_bookings.sql'],450,500,38,50,'middle');
lines(['git commit -m "Add daily','bookings query"'],1070,500,38,50,'middle');
lift(n0,-155);
const gy=1900,s=0.46,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});person(1330,gy,{s,mood:'happy',look:-1});
cBubble('so the other two files stay out of this commit.',480,1303,{to:[195,head],size:44,maxW:420});
cBubble('yes. edit after add? add it again.',1020,1308,{to:[1305,head],size:44,maxW:400});
cLabel('an',220,1800);cLabel('tuan',1280,1800,{side:'left'});
signature();
