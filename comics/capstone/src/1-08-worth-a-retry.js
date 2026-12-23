// size: 1500x2000
// out: comics/capstone/images/1-08-worth-a-retry.png
// kit: tools/comic-kit.js
// Reader gets: try again when the server has a problem, waiting longer each time, but fix the request when the mistake is yours.
cCaption('sometimes the API says no. an learns which no can change.',140,{size:60,maxW:1100});
const cross=(x,y,r=32)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x+r,y-r,x-r,y+r,{strokeWidth:5});};
text('503: the server has a problem',410,390,44);text('400: your request is wrong',1155,390,42);
line(820,340,820,960,{stroke:GREY,strokeWidth:2});
highlight(428,646,184,60);
line(60,560,760,560,{strokeWidth:2.4});
[['try 1',110],['try 2',410],['try 3',710]].forEach(([t,x])=>{ell(x,560,90,90,{fill:'#fff',fillStyle:'solid'});text(t,x,490,40);});
cross(110,560,24);cross(410,560,24);
curve([[688,560],[705,578],[736,538]],{strokeWidth:5,roughness:0.8});text('200',710,660,44);
text('wait 0.5 s',260,690,40);text('wait 1 s',520,690,40);
text('try 1',1155,490,40);cross(1155,560);
const oct=[...Array(8)].map((_,i)=>{const a=Math.PI/8+i*Math.PI/4;return [1155+190*Math.cos(a),800+170*Math.sin(a)];});
oct.forEach((p,i)=>line(...p,...oct[(i+1)%8],{strokeWidth:4}));
text('do not repeat it.',1155,790,38);text('fix it.',1155,850,44);
text('no answer at all: retry',W/2,1050,48);text('after 4 tries: stop with an error',W/2,1130,48);
const gy=1880,s=0.65,head=gy-790*s;
person(1190,gy,{s,mood:'happy',look:-1});
cLabel('an',1190-70*s,gy-380*s,{side:'left'});
cBubble('a busy server needs a pause. a wrong question needs a new question.',540,1370,{to:[1150,head+10],size:48,maxW:600});
signature();
