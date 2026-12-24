// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-05-rag.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: RAG (retrieval-augmented generation) searches first and puts only the pages it needs into the prompt, then the model answers.
text('so search first, then ask. this is RAG.',W/2,130,64);
text('retrieval-augmented generation',W/2,205,46,'middle',GREY);
rect(250,250,1000,140,{strokeWidth:3});
text('can i bring my dog to Lake View Studio,',W/2,308,44);text('or to another home in Hanoi?',W/2,364,44);
arrow([[430,400],[425,430],[420,465]],{strokeWidth:3.4});
const g=kShelf(70,490,700,560,5,18,[[4,9],[4,14]]);
text('our library, made up:',820,530,42,'start',GREY);text('24,000 pages, one per home',820,586,42,'start',GREY);
const stp=(n,x,y,a,b)=>{ell(x,y-14,72,72,{strokeWidth:3.2});text(String(n),x,y+2,46);text(a,x+56,y,50,'start');text(b,x+56,y+58,42,'start',GREY);};
stp(1,860,720,'retrieval','find the pages it needs');
stp(2,860,900,'augmented','add them to the prompt');
stp(3,1010,1090,'generation','write the answer');
// the same note as on 1-03, now with two pages on it
kNote(70,1130,860,620,[]);
text('the prompt',110,1205,50,'start');line(110,1225,380,1225,{strokeWidth:2.6});
highlight(88,1312,822,296);
[[102,['Quiet Attic,','Hanoi:','pets are welcome']],[516,['Lake View Studio,','Hanoi:','no pets']]].forEach(([x,l])=>{rect(x,1330,380,260,{fill:'#fff',fillStyle:'solid',strokeWidth:3});lines(l,x+20,1410,40,62);});
text('+ the rules for the bot',110,1655,42,'start');text('+ the question',110,1715,42,'start');
arrow([[g[0][0],g[0][1]+20],[g[0][0]+12,1190],[435,1314]],{strokeWidth:3.6});
arrow([[g[1][0],g[1][1]+20],[g[1][0]+20,1190],[690,1314]],{strokeWidth:3.6});
arrow([[940,1690],[990,1702],[1045,1694]],{strokeWidth:3.6});
kDesk(990,1787,420,95);kBot(1190,1789,0.75,{look:-1});
cBubble('not there. but Quiet Attic takes pets.',1190,1330,{to:[1190,1566],size:42,maxW:330});
signature();
