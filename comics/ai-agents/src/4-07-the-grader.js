// size: 1500x2000
// out: comics/ai-agents/images/4-07-the-grader.png
// kit: tools/comic-kit.js
// Reader gets: exact match fails good answers; check the fact instead: find the number and allow a small tolerance.
const tk=(x,y)=>{line(x-28,y-4,x-6,y+22,{strokeWidth:5});line(x-6,y+22,x+34,y-30,{strokeWidth:5});};
const xx=(x,y)=>{line(x-24,y-26,x+24,y+22,{strokeWidth:5});line(x+24,y-26,x-24,y+22,{strokeWidth:5});};

cCaption('now the grader. the same fact can be said in many ways.',130,{size:62});
text('expected: 99',750,340,56);
highlight(1106,392,328,576);
rect(50,390,1390,580);line(800,390,800,970);line(1100,390,1100,970);line(50,500,1440,500);
text('answer',80,462,44,'start',GREY);text('exact match',950,462,42,'middle',GREY);text('check the fact',1270,462,40);
['99','There are 99 orders.','I found 99 orders in RAW_ORDERS.','There are 98 orders.'].forEach((a,i)=>{const y=580+i*115;
  text(a,80,y+14,40,'start');(i===0?tk:xx)(950,y);(i<3?tk:xx)(1270,y);if(i<3)line(50,y+55,1440,y+55,{strokeWidth:1.4});});
text('within 1%: for 99, both 98 and 100 fail.',750,1040,44);
rect(120,1080,1260,150,{stroke:GREY,strokeWidth:2});
text('for summaries: a second model can be the judge.',750,1140,38,'middle',GREY);text('it costs one more call.',750,1195,38,'middle',GREY);
const gy=1890,s=0.52;
person(150,gy,{s,pose:'think',mood:'unsure',look:1});person(1280,gy,{s,mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('why did exact match fail that one?',630,1450,{to:[220,1530],size:46,maxW:500});
cBubble('it compared the words.\ni compare the number.',770,1750,{to:[1220,1610],size:46,maxW:600});
cLabel('hoa',200,gy-170);cLabel('an',1322,gy-170);
signature();
