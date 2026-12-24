// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// Reader gets: with many sources that must agree, and time, build the central warehouse (Inmon) first; a small team that needs answers soon starts with stars (Kimball); many dbt projects take a piece of each.
cCaption('which one, and when?',150,{size:72});
const sb=(x,y,w,h,o={})=>rect(x-w/2,y-h/2,w,h,{strokeWidth:2.6,fill:'#fff',fillStyle:'solid',...o});
const st=(x,y)=>{[[-35,-46],[35,-46]].forEach(([a,b])=>{line(x,y,x+a,y+b,{strokeWidth:2.4});sb(x+a,y+b,42,30,{strokeWidth:2});});line(x,y,x,610,{strokeWidth:2.6});sb(x,y,72,46);};
const card=(i,h,by,t)=>{const x=40+i*480;rect(x,260,460,750,{strokeWidth:3.2});text(h,x+230,340,52);text(by,x+230,400,40,'middle',GREY);
  line(x+30,680,x+430,680,{strokeWidth:2.2});text('take this when',x+230,738,42,'middle',GREY);lines(t,x+230,805,44,56,'middle');};
highlight(565,295,370,62);
card(0,'the middle first','Inmon',['many sources','must agree on one','truth, and you','have time']);
card(1,'stars first','Kimball',['the team is small','and people need','answers soon']);
card(2,'a piece of each','many dbt projects',['you need answers','soon, and many','marts share the','same clean tables']);
// sketches
cyl(200,425,140,120);[140,270,400].forEach((x,i)=>{line(270+(i-1)*30,548,x,600,{strokeWidth:2.6});sb(x,622,90,44);});
[620,750,880].forEach(x=>st(x,520));sb(750,628,360,42);
text('clean tables',1230,455,38);[1100,1230,1360].forEach(x=>{sb(x,494,96,44);line(x-48,486,x+48,486,{strokeWidth:2});});
[1165,1295].forEach((x,i)=>{line(1100+i*130,516,x-12,594,{strokeWidth:2.6});line(1230+i*130,516,x+12,594,{strokeWidth:2.6});sb(x,622,118,56);text('mart',x,634,38);});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});person(980,gy,{s,mood:'happy',look:-1});
arrow([[925,head+20],[810,1240],[755,1030]],{stroke:BLUE,strokeWidth:4.5});
cBubble('we are small,\nand i need\nanswers soon.',360,1200,{to:[332,head-6],size:46,maxW:600});
cBubble('then stars first,\nwith one shared\nlist of homes.',1170,1205,{to:[1005,head-4],size:46,maxW:600});
cLabel('linh',330+75*s,gy-250*s);cLabel('an',980+75*s,gy-250*s);
signature();
