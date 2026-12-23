// size: 1500x2000
// out: comics/docker/images/4-05-why-no-change.png
// kit: tools/comic-kit.js
// Reader gets: restart runs the same old image, up -d picks up new settings, and up -d --build picks up new code.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('tuan has a small room service. the code says 7 now. the page still says 4.',130,{size:60,maxW:1380});
rect(520,350,460,240,{strokeWidth:3});text('app.py',750,410,44);
text('4',660,540,110);line(610,545,710,465,{strokeWidth:6});text('7',840,540,110);
text('what tuan types',80,690,38,'start',GREY);text('what the page says',880,690,38,'start',GREY);
line(60,720,1440,720);
highlight(65,1108,1370,60);
[['docker compose restart web','4','same box again'],['docker compose up -d','4','new settings only'],['docker compose up -d --build','7','new image, new box']].forEach(([c,n,g],i)=>{
  const y=800+i*175;text(c,80,y,42,'start');text('Open rooms in Hanoi: '+n,880,y,42,'start');text(g,80,y+60,38,'start',GREY);line(60,y+100,1440,y+100,{strokeWidth:1.8});});
const gy=1880,s=0.55,head=gy-790*s;
person(160,gy,{s,mood:'unsure',look:1});person(1340,gy,{s,mood:'happy',look:-1});
cBubble('i restarted it three times.',540,1450,{to:[220,head+10],size:46,maxW:420});
cBubble('the image holds the old copy. build it again.',900,1710,{to:[1270,head+30],size:46,maxW:500});
text('tuan',160,1945,44);text('an',1200,1870,44,'end');line(1215,1855,1285,1855,{strokeWidth:2.6});
signature();
