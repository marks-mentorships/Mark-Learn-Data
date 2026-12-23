// size: 1500x2000
// out: comics/docker/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about starting a stack in the right order, fixing it when it breaks, and cleaning up safely.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cChapter('chapter 4','ready, broken, clean','an runs the stack every day, so every day something happens');
[90,565,1040].forEach(x=>box4(x,1150,370,300));
heart4(275,1300,70,BLUE);
line(750,1150,715,1230,{strokeWidth:4});line(715,1230,785,1290,{strokeWidth:4});line(785,1290,720,1370,{strokeWidth:4});line(720,1370,755,1450,{strokeWidth:4});
// broom
line(1350,1060,1230,1310,{strokeWidth:6});line(1190,1295,1265,1335,{strokeWidth:5});
[0,1,2,3,4,5].forEach(i=>line(1190+i*15,1297+i*8,1125+i*24,1400+i*5,{strokeWidth:2.6}));
[[1085,1410],[1095,1385],[1075,1435]].forEach(([x,y])=>line(x,y,x+30,y-6,{strokeWidth:2.4}));
[[275,'ready'],[750,'broken'],[1225,'clean']].forEach(([x,n])=>text(n,x,1540,56));
signature();
