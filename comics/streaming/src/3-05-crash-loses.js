// size: 1500x2000
// out: comics/streaming/images/3-05-crash-loses.png
// kit: tools/comic-kit.js
// Reader gets: if you save the bookmark before you write the rows, a crash in between loses the whole batch without any error.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
const p3bolt=(x,y,k=1,c=INK)=>{const p=[[20,0],[-25,70],[5,70],[-20,140],[45,52],[12,52],[45,0],[20,0]].map(([a,b])=>[x+a*k,y+b*k]);p.slice(1).forEach((q,i)=>line(...p[i],...q,{stroke:c,strokeWidth:3.6,roughness:0.8}));};
const p3tick=(x,y,k=1)=>{line(x,y,x+18*k,y+22*k,{strokeWidth:4.5});line(x+18*k,y+22*k,x+55*k,y-28*k,{strokeWidth:4.5});};
const p3cross=(x,y,r=28,c=INK)=>{line(x-r,y-r,x+r,y+r,{stroke:c,strokeWidth:4});line(x-r,y+r,x+r,y-r,{stroke:c,strokeWidth:4});};
const p3xs=[90,430,770,1110],p3w=[340,340,340,312];
const p3block=(i,y)=>{p3box(p3xs[i],y,p3w[i],130);text(i<3?'100':'92',p3xs[i]+p3w[i]/2,y+175,40,'middle',GREY);};
cCaption('the laptop dies in the middle of a batch. an starts the loader again. 100 rows are missing.',150,{size:64,maxW:1250});
p3box(90,450,520,130);text('1  move the bookmark',350,532,46);
arrow([[625,515],[680,508],[730,515]]);
p3bolt(755,440,1.15);
arrow([[825,515],[870,508],[915,515]],{stroke:GREY});
p3box(930,450,470,130,{stroke:GREY});text('2  write the rows',1165,532,46,'middle',GREY);
line(955,555,1375,475,{stroke:GREY,strokeWidth:4});
text('the log, in blocks of messages',90,710,40,'start',GREY);
[0,1,2,3].forEach(i=>p3block(i,740));
[0,2,3].forEach(i=>{const m=p3xs[i]+p3w[i]/2;text('written',m-30,820,46);p3tick(m+75,805,0.8);});
arrow([[600,990],[600,965],[600,935]],{strokeWidth:2.6});
text('bookmark says: done.',600,1035,44);text('table says: nothing',600,1090,44);
highlight(308,1178,452,76);
p3box(200,1160,1100,110,{fill:'none'});
text('292 rows of 392.  lag: 0.  no error',750,1232,52);
text('at most once',750,1360,60);
const gy=1880,s=0.6,head=gy-790*s;
person(1200,gy,{s,pose:'rest',mood:'unsure',look:-1});
cBubble('the bookmark went past rows i never wrote.',560,1570,{to:[1170,head-5],size:48,maxW:520});
cLabel('an',1200-70*s,gy-200*s,{side:'left'});
signature();
