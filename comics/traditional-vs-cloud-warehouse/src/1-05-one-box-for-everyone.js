// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-05-one-box-for-everyone.png
// kit: tools/comic-kit.js
// Reader gets: in one box every job shares the same machines, so a big load can slow down a small dashboard: this is called resource contention.
cCaption('month end. two jobs want the same four machines.',150,{size:64,maxW:1200});
const c0=frame(50,360,600,430,'browser','sales');
[0,1,2,3,4,5,6,7].forEach(i=>{const a=i*Math.PI/4;line(350+Math.cos(a)*32,c0+130+Math.sin(a)*32,350+Math.cos(a)*62,c0+130+Math.sin(a)*62,{strokeWidth:5,stroke:i<3?INK:'#aaa'});});
text('loading ...',350,c0+275,54);
rect(780,340,670,715,{strokeWidth:9});
text('the box',1115,420,54);
[0,1,2,3].forEach(i=>{const x=815+i*152;rect(x,460,145,470,{strokeWidth:3,fill:INK,hachureGap:15,fillWeight:1.3});});
rect(905,640,420,100,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});text('month-end load',1115,705,50);
highlight(815,945,601,84);
[0,1,2,3].forEach(i=>rect(815+i*152,945,145,84,{strokeWidth:3}));
[0,1,2,3].forEach(i=>text('bao',887+i*152,1001,42));
arrow([[560,800],[600,960],[768,990]],{strokeWidth:3});
text('this is resource contention',1115,1135,46);
text('a made-up day:',310,935,40,'middle',GREY);text('what if we buy the box?',310,987,40,'middle',GREY);
const gy=1880,s=0.54,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1300,gy,{s,look:-1});
cBubble('it was fast yesterday.',330,1210,{to:[238,head-6],size:50,maxW:380});
cBubble('we can keep a share for you. then my load takes longer.',800,1500,{to:[1245,head+95],size:46,maxW:500});
cLabel('bao, sales',230+75*s,gy-200*s);cLabel('tuan',1300-75*s,gy-150*s,{side:'left'});
signature();
