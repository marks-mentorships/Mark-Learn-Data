// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-09-where-parquet-hurts.png
// kit: tools/comic-kit.js
// Reader gets: Parquet is hard to use by hand: a text editor cannot show it, adding one row usually means a new file, and thousands of tiny files are slow.
cCaption('so always Parquet? no. three things are harder with it.',150,{size:64,maxW:1200});
const chest=(x,y,w,h,n,k=1)=>{const f=h*0.24,r=(h-f)/n;rect(x,y,w,h,{strokeWidth:3.6*k,fill:'#fff',fillStyle:'solid'});for(let i=1;i<=n;i++)line(x,y+i*r,x+w,y+i*r,{strokeWidth:2.6*k});
  for(let j=1;j<4;j++)line(x+j*w/4,y,x+j*w/4,y+n*r,{strokeWidth:2.2*k});if(k===1)for(let i=0;i<n;i++)for(let j=0;j<4;j++)ell(x+(j+0.5)*w/4,y+(i+0.5)*r,20,14,{strokeWidth:2});return y+n*r;};
// 1: a text editor
frame(60,310,730,400,'editor','bookings.parquet');
text('PAR1',95,450,54,'start');
for(let i=0;i<4;i++){const yy=435+i*70,x0=i?95:250,p=[];for(let q=0;x0+q*22<750-((i*53)%90);q++)p.push([x0+q*22,yy+[-16,14,-5,20,-20,8][(q*(i+2)+i)%6]]);curve(p,{strokeWidth:2.6});}
const s=0.5,gy=730,head=gy-790*s;
person(1330,gy,{s,look:-1,mood:'unsure'});
cBubble('i cannot\nread this.',1015,430,{to:[1290,head+66],size:44});
cLabel('hoa',1290,gy-120*s,{side:'left'});
line(60,785,1440,785,{strokeWidth:2,stroke:GREY});
// 2: one more booking
add(rc.polygon([[60,850],[250,850],[290,890],[290,1130],[60,1130]],O({strokeWidth:3.6})));
for(let i=0;i<5;i++)line(85,905+i*36,265-(i*31)%50,905+i*36,{strokeWidth:2.4,stroke:GREY});
line(85,1090,255,1090,{strokeWidth:6});text('+ 1 line',175,1190,44);
const fy=chest(430,850,300,280,3);text('footer',580,1115,42);text('a finished file',580,1190,44);
lines(['one more booking?','a CSV takes one more line.','for Parquet you usually','write a new file.'],810,900,50,74,'start');
line(60,1250,1440,1250,{strokeWidth:2,stroke:GREY});
// 3: many tiny files
highlight(800,1309,540,68);
for(let r=0;r<4;r++)for(let c=0;c<6;c++)chest(70+c*112,1315+r*112,88,84,1,0.7);
lines(['thousands of tiny files','are slow. each one has its','own footer to open first.'],810,1355,50,74,'start');
const g2=1890,s2=0.4,h2=g2-790*s2;
person(795,g2,{s:s2,look:1,mood:'happy'});
cBubble('i join them\ninto big files.',1195,1680,{to:[833,h2+55],size:44,maxW:600});
cLabel('tuan',840,g2-30);
signature();
