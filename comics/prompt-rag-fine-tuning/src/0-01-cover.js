// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: a chatbot can get a note (the prompt), a library (RAG) or a school (fine-tuning), and each one fixes something else.
text('prompt, RAG,',W/2,230,150);text('fine-tuning',W/2,400,150);
highlight(330,474,840,80);
text('a note, a library, or a school?',W/2,532,58);
// the note
kNote(100,740,360,290,['house rule:','no pets'],54);
// the library
kShelf(560,680,380,350,3,9);
// the school
kBoard(1035,700,400,330);
text('question',1080,775,40,'start',GREY);text('good answer',1080,835,40,'start');line(1070,865,1400,865,{strokeWidth:2,stroke:GREY});
text('question',1080,920,40,'start',GREY);text('good answer',1080,980,40,'start');
[[280,'prompt'],[750,'RAG'],[1235,'fine-tuning']].forEach(([x,n],i)=>{kDesk(x-190,1460,380,240);kBot(x,1462,1.02,{cap:i===2,look:i===2?0:0});text(n,x,1605,60);});
signature();
