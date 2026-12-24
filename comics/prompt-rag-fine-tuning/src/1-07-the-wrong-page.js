// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-07-the-wrong-page.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: a search can bring the wrong page, and then the answer is wrong and sounds right, so show the source and test the search first.
cCaption('two homes have the same name.\nthe search can bring the wrong one.',130,{size:64});
text('can i bring my dog to Cozy Studio in Hanoi?',60,320,46,'start');
const pg=(x,h,c,r,v)=>{kNote(x,370,450,300,[]);text('home '+h,x+30,425,40,'start',GREY);lines(['Cozy Studio',c,r],x+30,495,44,62);text('near the question: '+v,x+225,725,42);};
pg(60,6,'Hanoi','no pets','0.78');pg(560,12,'Ho Chi Minh City','pets are welcome','0.84');
arrow([[785,745],[775,780],[740,815]],{strokeWidth:3.8});
const c=frame(60,830,950,270,'editor','the bot');
text('yes! pets are welcome at Cozy Studio.',95,c+75,46,'start');
highlight(84,c+108,700,62);text('source: home 12, Ho Chi Minh City',95,c+154,44,'start');
person(1270,1125,{s:0.62,look:-1,mood:'unsure'});text('wei, guest',1270,1188,44);
cBubble('but i asked about Hanoi!',1250,415,{to:[1268,624],size:44,maxW:320});
text('3 of an\u2019s 20 questions, asked after every change',60,1215,43,'start');
rect(60,1245,1380,305,{strokeWidth:3});line(60,1312,1440,1312,{strokeWidth:2.6});
const row=(y,a,b,d,col)=>{text(a,85,y,40,'start',col);text(b,965,y,40,'start',col);text(d,1205,y,40,'start',col);};
row(1293,'question','we need','it found',GREY);
row(1368,'can i smoke in Train Street Flat?','home 8','home 8');kTick(1395,1353,0.8);
row(1444,'when can i check in at Lake View Studio?','home 2','home 2');kTick(1395,1429,0.8);
row(1520,'can i bring my dog to Cozy Studio in Hanoi?','home 6','home 12');kCross(1400,1507,0.8);
const gy=1885,s=0.4;
person(130,gy,{s,look:1,mood:'happy'});cLabel('an',165,gy-40);
cBubble('the bot read the wrong page.\nso i fix the search first.',790,1735,{to:[172,gy-650*s],size:46,maxW:780});
text('made-up rules, one small search model, on our laptop',60,1950,40,'start',GREY);
signature();
