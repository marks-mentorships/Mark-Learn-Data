// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: start with the prompt, add RAG when facts are missing, fine-tune when the behaviour is wrong; the three add up.
cCaption('look at the wrong answers first.\nthen add what is missing.',130,{size:62,maxW:1400});
const card=(y,name,why)=>{rect(60,y,1380,345,{strokeWidth:3.2});text(name,650,y+82,60,'start');text('take this when',650,y+145,42,'start',GREY);
  why.forEach((l,i)=>text(l,650,y+212+i*60,44,'start'));};
const plus=y=>{ell(750,y,84,84,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});line(728,y,772,y,{strokeWidth:6});line(750,y-22,750,y+22,{strokeWidth:6});};
highlight(636,308,236,78);
card(280,'prompt',['all facts fit into one prompt,','and a clear rule is enough.']);text('start here',1405,362,46,'end');
kNote(100,350,205,215);kBot(465,590,0.78,{look:-1});
card(675,'RAG',['one prompt cannot hold all facts,','and a question needs only a few.']);
kShelf(95,740,225,220,3,6);kBot(465,985,0.78,{look:-1});
card(1070,'fine-tuning',['the facts are right, but the tone','or the format is still wrong.']);
kBoard(92,1140,230,185,40);[0.3,0.5,0.7].forEach((k,i)=>line(125,1140+185*k,[270,285,240][i],1140+185*k,{strokeWidth:2.6,stroke:GREY}));kBot(465,1385,0.72,{cap:1,look:-1});
plus(650);plus(1045);
const gy=1885,s=0.52;
person(200,gy,{s,look:1,mood:'happy'});cLabel('an',245,gy-70);
cBubble('i ask the same 20 questions\nafter every change.\nso i know what helped.',820,1665,{to:[248,gy-655*s],size:46,maxW:700});
signature();
