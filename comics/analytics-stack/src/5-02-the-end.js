// size: 1500x2000
// out: comics/analytics-stack/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and where its ideas come from.
text('the end',750,520,130);
const gy=1300,s=0.6;
person(450,gy,{s,pose:'wave',mood:'happy',look:1});
person(750,gy,{s,pose:'wave',mood:'happy'});
person(1050,gy,{s,pose:'wave',mood:'happy',look:-1});
[[450,'linh'],[750,'tuan'],[1050,'an']].forEach(([x,n])=>text(n,x,gy+90,52));
cCaption('learn the ideas, and the next tool will not scare you',1560,{size:56,maxW:1150});
cCaption('concepts from the analytics setup guidebook, by holistics. the words and drawings are our own; no book text or figures are reproduced.',1790,{size:38,maxW:1150,color:GREY});
signature();
