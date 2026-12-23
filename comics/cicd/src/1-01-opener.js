// size: 1500x2000
// out: comics/cicd/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about finding mistakes on your own computer, before anyone else sees them.
cChapter('chapter 1','catch it on your laptop','one small rename on a friday');
const by=950;
['fri','sat','sun','mon'].forEach((d,i)=>{const x=70+i*340;rect(x,by,340,620,{strokeWidth:3});line(x,by+100,x+340,by+100,{strokeWidth:2.4});text(d,x+170,by+72,60);});
rect(130,1100,220,90,{strokeWidth:2.6});text('status',240,1162,44);
arrow([[240,1205],[246,1270],[240,1335]]);
rect(85,1350,310,90,{strokeWidth:2.6});text('booking_status',240,1410,40);
const tx=1130,ty=1160;
rect(tx,ty,240,240,{strokeWidth:3});[60,120,180].forEach(d=>line(tx,ty+d,tx+240,ty+d,{strokeWidth:2}));line(tx+120,ty,tx+120,ty+240,{strokeWidth:2});
const crack=[[tx+150,ty-30],[tx+105,ty+60],[tx+150,ty+105],[tx+95,ty+170],[tx+125,ty+275]];
for(let i=1;i<crack.length;i++){line(...crack[i-1],...crack[i],{stroke:'#fff',strokeWidth:22,roughness:0.3});}
for(let i=1;i<crack.length;i++){line(crack[i-1][0]-9,crack[i-1][1],crack[i][0]-9,crack[i][1],{strokeWidth:2.6});line(crack[i-1][0]+11,crack[i-1][1],crack[i][0]+11,crack[i][1],{strokeWidth:2.6});}
curve([[240,1470],[420,1660],[750,1720],[1080,1660],[1250,1450]],{stroke:BLUE,strokeWidth:6,strokeLineDash:[4,22],roughness:0.4,disableMultiStroke:true});
signature();
