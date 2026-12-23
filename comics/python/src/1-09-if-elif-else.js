// size: 1500x2000
// out: comics/python/images/1-09-if-elif-else.png
// kit: tools/comic-kit.js
// Reader gets: Python checks the conditions from top to bottom, takes the first true one, and the indented lines belong to it.
const pyl=(a,x,y,sz,lh,c=INK)=>a.forEach((s,i)=>{const n=s.match(/^ */)[0].length;text(s.slice(n),x+n*18,y+i*lh,sz,'start',c);});

cCaption('bao has names for stays: short, standard, long. an writes the rule down once.',150,{size:60,maxW:1350});
frame(70,300,785,740,'editor');
highlight(150,800,420,54);
pyl(['nights = 3','','if nights < 1:','    label = "invalid"','elif nights <= 2:','    label = "short"','elif nights <= 6:','    label = "standard"','else:','    label = "long"','print(nights, label)'],110,430,40,58);
// bracket over one indent
line(112,592,112,604,{strokeWidth:2});line(112,604,180,604,{strokeWidth:2});line(180,604,180,592,{strokeWidth:2});
frame(70,1055,300,150,'terminal');text('3 standard',110,1175,44,'start');
text('4 spaces: inside the if',455,604,38,'start',GREY);
rect(930,310,230,80,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('3 nights',1045,365,42);
const gate=(y,t,c)=>{const o={stroke:c,strokeWidth:3.2};line(900,y,900,y+110,o);line(1190,y,1190,y+110,o);line(900,y,1190,y,o);text(t,1210,y+50,38,'start',c);};
gate(450,'< 1',INK);gate(610,'<= 2',INK);gate(770,'<= 6',INK);gate(930,'else',GREY);
arrow([[1045,395],[1040,520],[1000,610],[1045,700],[1045,790],[1045,845]],{stroke:BLUE,strokeWidth:4});
const cross=(x,y)=>{line(x,y,x+34,y+34,{strokeWidth:4});line(x+34,y,x,y+34,{strokeWidth:4});};
cross(1080,500);text('no',1130,532,40,'start');cross(1080,660);text('no',1130,692,40,'start');
curve([[1070,825],[1085,845],[1112,800]],{strokeWidth:4});text('yes',1115,858,40,'start');
const gy=1890,s=0.47,head=gy-790*s;
person(340,gy,{s,mood:'happy',look:1});person(1130,gy,{s,mood:'happy',look:-1});
text('bao',340,gy+75,48);text('an',1130,gy+75,48);
cBubble('three nights? standard.',360,1335,{to:[345,head],size:44,maxW:420});
cBubble('it stops at the first yes. so the order matters.',1090,1285,{to:[1125,head],size:44,maxW:440});
signature();
