// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-03-prompt.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: the prompt is all the text that the model reads before it answers, so a rule you write into it works at once, without training.
cCaption('an writes the rule into the prompt.\nit works on the next question.',130,{size:64});
text('prompt: all the text the model reads before it answers',W/2,300,40,'middle',GREY);
kNote(80,370,900,640,[]);
text('the prompt',130,450,50,'start');line(130,470,400,470,{strokeWidth:2.6});
text('you answer the guests of our homes.',130,560,44,'start');
highlight(118,593,560,64);
text('Lake View Studio: no pets.',130,640,44,'start');
text('not in here? say that you do not know.',130,720,44,'start');
line(130,775,900,775,{strokeWidth:2,stroke:GREY});
text('tam asks:',130,835,42,'start',GREY);
lines(['can i bring my dog to','Lake View Studio?'],130,900,44,60);
arrow([[995,820],[1190,850],[1235,1000],[1235,1215]],{strokeWidth:3.6});
kDesk(1010,1560,440,280);kBot(1230,1562,1.05,{look:-1});
cBubble('sorry, no pets at Lake View Studio.',690,1200,{to:[1055,1390],size:50,maxW:460});
const gy=1880,s=0.78;
person(190,gy,{s,look:1,mood:'happy'});cLabel('an',250,gy-90);
cBubble('the model is the same. it only reads more.',670,1590,{to:[264,gy-650*s],size:48,maxW:420});
text('a made-up chat',60,1950,40,'start',GREY);
signature();
