// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-06-how-it-finds.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: embeddings turn each text into numbers, and near numbers mean a near topic, so a semantic search for "dog" finds "pets".
cCaption('the guest says "dog". the book says "pets".\nhow does the search find it?',130,{size:60,maxW:1400});
text('embedding: a text turned into a list of numbers',W/2,295,42,'middle',GREY);
text('can i bring my dog?',90,372,44,'start');arrow([[520,358],[570,362],[620,358]],{strokeWidth:3});
text('-0.002, -0.116, 0.045, ... 384 numbers',650,372,42,'start');
// the map: the distance from the middle is 1 minus the measured number, 1000px for 1
const cx=740,cy=960,pt=(v,deg)=>{const r=1000*(1-v),a=deg*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];};
const near=(v,deg,ls,lx,ly,an,big)=>{const [x,y]=pt(v,deg);line(cx,cy,x,y,{strokeWidth:big?4:2,stroke:big?INK:GREY,roughness:0.8});
  ell(x,y,big?28:20,big?28:20,{fill:INK,fillStyle:'solid'});ls.forEach((l,i)=>text(l,lx,ly+i*50,40,an));text(v.toFixed(2),lx,ly+ls.length*50+4,big?52:42,an);};
highlight(1022,846,358,116);
near(0.727,-15,['pets are welcome'],1034,888,'start',1);
near(0.624,190,['no pets'],340,890,'end',1);
near(0.537,50,['parking is behind','the house'],1064,1300,'start');
near(0.515,-110,['check-in starts','at 14:00'],548,480,'end');
near(0.513,130,['please be quiet','after 22:00'],400,1310,'end');
near(0.501,205,['smoking is','not allowed'],262,680,'end');
near(0.453,-50,['the wifi password','is on the fridge'],1112,530,'start');
rect(cx-225,cy+18,450,76,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('can i bring my dog?',cx,cy+70,44);
['compare two lists,','get one number.','a higher number is nearer.','1 is the same text.'].forEach((l,i)=>text(l,cx,1250+i*52,40));
ell(cx,cy,30,30,{fill:INK,fillStyle:'solid'});
const gy=1870,s=0.48;
person(120,gy,{s,look:1,mood:'unsure'});cLabel('tuan',160,gy-60);
person(1395,gy,{s,look:-1,mood:'happy'});cLabel('an',1355,gy-60,{side:'left'});
cBubble('no rule here\nsays "dog".',480,1620,{to:[166,gy-650*s],size:44,maxW:320});
cBubble('near means\nsame topic,\nnot "yes".',1030,1640,{to:[1350,gy-650*s],size:44,maxW:350});
text('made-up rules, a small search model, on our laptop',60,1945,40,'start',GREY);
signature();
