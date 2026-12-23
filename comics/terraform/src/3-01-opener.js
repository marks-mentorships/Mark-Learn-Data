// size: 1500x2000
// out: comics/terraform/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 uses the same commands for containers, modules and a small data lake.
const pail=(cx,y,w,h)=>{ell(cx,y,w,w*0.2);line(cx-w/2,y,cx-w*0.36,y+h);line(cx+w/2,y,cx+w*0.36,y+h);curve([[cx-w*0.36,y+h],[cx,y+h+w*0.09],[cx+w*0.36,y+h]]);};

cChapter('chapter 3','build something real','same three commands, bigger things');
rect(140,1110,130,170);[1150,1185,1220].forEach(y=>line(165,y,245,y,{strokeWidth:2}));text('a file',205,1340,42);
rect(380,1060,240,220);[430,480,530,570].forEach(x=>line(x,1085,x,1255,{strokeWidth:2}));text('a container',500,1340,42);
cyl(740,1010,220,270);text('a database',850,1340,42);
pail(1180,980,340,300);[1086,1150].forEach(y=>line(1180-158+(y-980)*0.14,y,1180+158-(y-980)*0.14,y,{strokeWidth:2.4}));
['gold','silver','bronze'].forEach((s,i)=>text(s,1180,[1060,1128,1220][i],40));text('a bucket',1180,1360,42);
arrow([[140,1420],[700,1440],[1360,1410]],{stroke:BLUE,strokeWidth:4});
[['init',420],['plan',750],['apply',1080]].forEach(([s,x])=>{rect(x-120,1560,240,140,{strokeWidth:4});rect(x-105,1573,210,114,{strokeWidth:2});text(s,x,1652,60);});
signature();
