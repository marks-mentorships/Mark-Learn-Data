// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-08-fine-tuning.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: fine-tuning trains the model more, on many good examples, and changes its habits: tone, format, or one special task.
cCaption('right facts, but every answer sounds different.\nso the model goes to school: fine-tuning.',130,{size:60,maxW:1490});
[['no.'],['we regret to inform you','that animals are forbidden.'],['nooo pets, sorry!!!']].forEach((l,i)=>{const y=[330,460,660][i],h=[100,170,100][i];rect(60,y,570,h,{strokeWidth:3});lines(l,88,y+64,40,56);});
text('made up: one fact, three tones',60,825,40,'start',GREY);
kBoard(700,320,740,540);
[['can i smoke inside?','hi! sorry, no smoking here.'],['when is check-in?','hi! you can come from 14:00.'],['is there parking?','hi! yes, behind the house.']].forEach(([q,a],i)=>{const y=388+i*140;text(q,745,y,42,'start',GREY);text(a,745,y+58,46,'start');});
text('... and many more',745,808,42,'start',GREY);
arrow([[1240,880],[1250,980],[1245,1085]],{strokeWidth:3.6});
kDesk(1020,1450,425,120);kBot(1240,1452,0.95,{cap:1});
// the fact still comes from the prompt, not from school
kNote(810,1210,215,190,[]);text('prompt:',918,1300,40,'middle',GREY);text('no pets',918,1360,42);arrow([[1030,1310],[1058,1312],[1088,1310]],{strokeWidth:3.4});
const gy=1570,s=0.72;
person(720,gy,{s,look:1,mood:'happy',pose:'point',to:[868,1045]});line(853,1064,985,868,{strokeWidth:4});text('hoa, marketing',720,1640,44);
cBubble('three examples\nin the prompt\nhelped, but\nnot always.',315,1080,{to:[662,gy-650*s],size:42,maxW:460});
arrow([[1240,1590],[1235,1630],[1220,1690]],{strokeWidth:3.6});
rect(300,1705,1140,120,{strokeWidth:3});highlight(345,1732,880,66);
text('hi! sorry, no pets at Lake View Studio.',360,1782,48,'start');
lines(['fine-tuning: more training, on your own examples.','now the model itself changes.'],60,1892,40,53,'start',GREY);
signature();
