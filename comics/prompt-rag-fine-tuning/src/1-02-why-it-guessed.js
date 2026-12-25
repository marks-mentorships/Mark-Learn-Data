// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-02-why-it-guessed.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: a language model learned from texts up to some day, your house rules were not in them, and it writes a likely answer anyway.
cCaption('it learned from many texts.\nour house book was not one of them.',130,{size:64});
const pap=(x,y,l)=>kNote(x,y,250,150,l,40);
pap(70,390,['travel','blogs']);pap(350,350,['hotel','pages']);pap(630,390,['old','news']);pap(210,560,['forums']);pap(490,560,['recipes']);
line(985,330,985,860,{strokeWidth:3.4,strokeLineDash:[18,14]});
text('its lessons',965,800,42,'end');text('end here',965,850,42,'end');
highlight(1050,400,400,270);kNote(1060,410,380,250,[]);text('our house book',1250,520,44);text('the rules of',1250,584,38);text('all our homes',1250,632,38);
text('never read',1250,740,46);
arrow([[475,735],[470,770],[470,815]],{strokeWidth:3.6});
kBot(470,1130,1.02,{});
text('the model: the program that writes the answers',60,1195,40,'start',GREY);
rect(60,1270,960,430,{strokeWidth:3.2});
text('can i bring my dog?',100,1350,48,'start');text('how likely',970,1382,40,'end');
[['yes, of course!',500],['yes, for a fee.',280],['sorry, no.',160]].forEach(([l,w],i)=>{const y=1450+i*88;text(l,100,y,46,'start');rect(470,y-40,w,50,{fill:i?'#fff':'#ddd',fillStyle:'solid',strokeWidth:2.6});});
text('a drawing, not real counts',60,1765,40,'start',GREY);
const gy=1870,s=0.72;
person(1270,gy,{s,look:-1});text('an, analyst',1190,gy-20,44,'end');
cBubble('no rule, so it writes what sounds likely.',1215,1010,{to:[1268,gy-790*s-6],size:46,maxW:350});
signature();
