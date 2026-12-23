// size: 1500x2000
// out: comics/streaming/images/2-09-the-bookmark.png
// kit: tools/comic-kit.js
// Reader gets: a committed offset is the group's saved bookmark, and it points at the next message to read.
cCaption('an stops the reader for lunch. how does it know where to go on?',130,{size:62});
text('partition 1',190,400,44,'start');
const x0=190,bw=160,y=440;
highlight(x0+3*bw+35,y-95,90,180);
for(let i=0;i<7;i++){const x=x0+i*bw;rect(x,y,bw,130,{strokeWidth:3,roughness:1});text(String(57+i),x+bw/2,y+178,42,'middle',GREY);
  if(i<3)curve([[x+50,y+68],[x+72,y+92],[x+115,y+38]],{strokeWidth:4,roughness:0.6});}
text('...',120,y+80,56); text('...',1380,y+80,56);
const bx=x0+3*bw+50;
add(rc.polygon([[bx,y-80],[bx+60,y-80],[bx+60,y+70],[bx+30,y+40],[bx,y+70]],O({fill:INK,fillStyle:'hachure',strokeWidth:3.4})));
lines(['committed: 60 =','the next one to read'],bx+90,y-90,42,50);
line(bx+30,y+195,bx+30,y+270,{strokeWidth:2.8});
rect(bx-80,y+275,220,100); text('broker',bx+30,y+340,44);
text('kept on the broker, per group and partition',750,875,40);
const top0=frame(230,930,1040,210,'editor');
lines(['"enable.auto.commit": False,','consumer.commit(asynchronous=False)'],270,top0+58,42,58);
text('save the place after the work',750,1200,44);
text('by default this client commits every 5 seconds, finished or not',750,1275,38,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1}); person(1270,gy,{s,mood:'happy',look:-1});
// an's cup, in the hand by the hip
const hx=1270-22,hy=gy-160; rect(hx-40,hy-26,44,52,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6,roughness:0.8});
curve([[hx-40,hy-16],[hx-58,hy-4],[hx-40,hy+12]],{strokeWidth:2.4});
curve([[hx-20,hy-38],[hx-12,hy-52],[hx-20,hy-66]],{strokeWidth:2});
cLabel('tuan',215,gy-190); cLabel('an',1315,gy-190,{size:40});
cBubble('it is a bookmark, and i decide when to move it.',860,1455,{to:[1225,head+25],size:44,maxW:430});
cBubble('remember that. it matters when things break.',720,1775,{to:[220,head+70],size:44,maxW:400});
signature();
