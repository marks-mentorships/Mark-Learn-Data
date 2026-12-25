// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-06-cut-the-glue.png
// kit: tools/comic-kit.js
// Reader gets: in the cloud the rows sit in cheap shared storage and compute is rented beside it, so each one grows alone: separation of storage and compute.
// chip: a processor, drawn as a small square with pins
const chip=(x,y,w,h,o={})=>{for(let i=1;i<4;i++){line(x+w*i/4,y-14,x+w*i/4,y,{strokeWidth:2.4,...o});line(x+w*i/4,y+h,x+w*i/4,y+h+14,{strokeWidth:2.4,...o});}
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',...o});rect(x+w*0.3,y+h*0.3,w*0.4,h*0.4,{strokeWidth:2,...o});};
cCaption('in the cloud, the disk and the processor come apart.',140,{size:64,maxW:1200});
highlight(270,296,960,80);
text('separation of storage and compute',750,352,54);
const two=(x,y)=>[0,1].forEach(i=>chip(x,y+i*110,110,66));
// row 1: more rows, the store grows
text('more rows',60,480,56,'start');
cyl(80,560,190,210);text('rows',175,690,44);two(340,585);
text('2',500,695,60);arrow([[570,670],[640,662],[735,670]],{strokeWidth:3.6});
cyl(790,440,390,400);text('ten times',985,650,50);text('the rows',985,712,50);two(1250,585);text('2',1410,695,60);
text('storage',175,825,42,'middle',GREY);text('compute',395,825,42,'middle',GREY);
line(60,885,1440,885,{strokeWidth:1.8,stroke:GREY});
// row 2: more work, the compute grows
text('more work',60,970,56,'start');
cyl(80,1040,190,210);text('rows',175,1170,44);two(340,1065);
text('2',500,1175,60);arrow([[570,1150],[640,1142],[735,1150]],{strokeWidth:3.6});
cyl(790,1040,190,210);text('rows',885,1170,44);
for(let r=0;r<5;r++)for(let c=0;c<2;c++)chip(1050+c*150,945+r*85,110,48);
text('10',1390,1175,60);
const gy=1880,s=0.52,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});
cBubble('bao\u2019s dashboard can get\nits own machines, apart\nfrom the load.',740,1510,{to:[285,head+45],size:48,maxW:600});
cLabel('an',210+75*s,gy-200*s);
text('a drawing, not real counts',890,1748,40,'middle',GREY);
cCaption('not every cloud warehouse began like this:\nredshift split them in december 2019.',1818,{size:40,maxW:1000,x:890,color:GREY});
signature();
