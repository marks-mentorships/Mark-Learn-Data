// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-06-read-the-diary.png
// kit: tools/comic-kit.js
// Reader gets: change data capture, CDC, reads the log and turns it into events in order: insert, update, update, delete.
// the diary: a notebook with rings on the left
const diary=(x,y,w,h,n=Math.round(h/70))=>{rect(x+9,y+9,w,h,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});rect(x,y,w,h,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  for(let i=0;i<n;i++)ell(x,y+(i+0.5)*h/n,Math.min(44,h/n*0.8),Math.min(20,h/n*0.4),{strokeWidth:2.8});};
cCaption('CDC reads the same diary, and tells us every change in order.',140,{size:64,maxW:1100});
// the log, not made for people
diary(560,300,820,430,6);
for(let i=0;i<4;i++){const y=385+i*85,p=[];for(let k=0;k<=34;k++)p.push([630+k*20,y+(k%2?-16:14)*(0.5+((k*7+i*5)%6)/8)]);curve(p,{strokeWidth:2.6});line(625,y+36,1340,y+36,{strokeWidth:1.4,stroke:GREY});}
text('the log: not made for people',970,800,46);
const gy=900,s=0.62,head=gy-790*s;
person(330,gy,{s,mood:'happy',pose:'point',look:1,to:[565,560]});cLabel('an',285,gy-100,{side:'left'});
arrow([[750,825],[752,870],[750,925]],{strokeWidth:4});
rect(330,945,840,150,{strokeWidth:4});text('CDC: change data capture',W/2,1040,62);
arrow([[750,1105],[752,1150],[750,1200]],{strokeWidth:4});
highlight(1160,1360,230,72);
[['insert',['45','pending','1,800,000']],['update',['44','checked_in']],['update',['44','checked_out']],['delete',['43']]].forEach(([t,ls],i)=>{const x=60+i*350;
  rect(x,1225,330,400,{strokeWidth:3.4});ell(x+55,1282,74,74,{strokeWidth:3});text(String(i+1),x+55,1298,48);
  text(t,x+165,1415,56);lines(ls,x+165,1490,44,56,'middle');});
line(60,1690,1420,1690,{strokeWidth:2.6});arrow([[60,1690],[740,1688],[1440,1690]],{strokeWidth:2.6});text('time',W/2,1745,44,'middle',GREY);
text('some CDC tools work without the log. this one reads it.',640,1850,44,'middle',GREY);
signature();
