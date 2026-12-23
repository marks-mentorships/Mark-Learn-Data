// size: 1500x2000
// out: comics/streaming/images/2-10-lag.png
// kit: tools/comic-kit.js
// Reader gets: lag is how many messages a group still has to read, and if the code was wrong you can move the bookmark back.
cCaption('after lunch an checks how far behind the group is.',130,{size:64});
const top0=frame(40,270,1420,450,'terminal');
text('$ ./rpk group describe revenue',80,top0+60,40,'start');
text('TOTAL-LAG',80,top0+125,40,'start'); text('177',340,top0+125,40,'start');
const cols=[190,520,900,1240];
highlight(1150,top0+150,180,220);
['PARTITION','CURRENT-OFFSET','LOG-END-OFFSET','LAG'].forEach((h,i)=>text(h,cols[i],top0+190,38,'middle',GREY));
[['0','142','142','0'],['1','60','130','70'],['2','13','120','107']].forEach((r,j)=>r.forEach((v,i)=>text(v,cols[i],top0+250+j*55,40)));
text('partition 1:  130 - 60 = 70',750,790,48);
const spark=(x,pts,s)=>{line(x,850,x,990,{strokeWidth:2.4});line(x,990,x+360,990,{strokeWidth:2.4});curve(pts.map(([a,b])=>[x+a,b]),{strokeWidth:3.4,roughness:0.8});text(s,x+180,1045,40);};
spark(190,[[20,970],[80,880],[140,965],[200,885],[260,970],[340,900]],'up and down again: normal');
spark(950,[[20,975],[100,950],[180,930],[260,890],[340,855]],'only up: too slow, or stuck');
const t2=frame(120,1100,1260,155,'terminal');
text('$ ./rpk group seek revenue --to start',160,t2+55,40,'start');
lines(['found a bug? stop the readers,','move the bookmark back, read again'],750,1310,40,50,'middle');
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1}); person(1330,gy,{s,mood:'unsure',look:-1});
cLabel('an',215,gy-190); cLabel('linh',1285,gy-190,{side:'left'});
cBubble('is 177 bad?',985,1495,{to:[1290,head+15],size:48,maxW:380});
cBubble('not if it shrinks. it is bad if it only grows.',740,1750,{to:[220,head+70],size:44,maxW:420});
text('some output is left out here',1425,400,38,'end',GREY);
signature();
