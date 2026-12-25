// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: start with the prompt, use RAG for missing facts and fine-tuning for the wrong manner, and measure after every change.
text('what an learned',W/2,200,96);
[['the model does not know our rules.','write them into the prompt.'],['too many rules for one prompt?','let it search first. that is RAG.'],['right facts, but the wrong tone?','then fine-tuning can help.']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(548,1048,352,74);
rect(500,1010,940,740,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['start with the prompt, add RAG','when the facts do not fit,','fine-tune when it has the facts','but answers in the wrong way,','and ask the same questions','after every change.'],560,1225,52,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
