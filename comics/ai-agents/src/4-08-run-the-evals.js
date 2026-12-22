// size: 1500x2000
// out: comics/ai-agents/images/4-08-run-the-evals.png
// kit: tools/comic-kit.js
// Reader gets: the runner asks every question and gives a pass rate; a crash counts as a failed case, and the reason says what to fix.
cCaption('an runs all the cases. one failed. the reason says why.',130,{size:62});
frame(40,300,1420,480,'terminal');
text('id',75,440,38,'start',GREY);text('result',500,440,38,'start',GREY);text('reason',680,440,38,'start',GREY);
highlight(670,575,720,70);
[['order_count','PASS','found 99, expected 99'],['completed_orders','FAIL','error: RuntimeError: API timed out'],['credit_card_total','PASS','found 871, expected 871.0']].forEach((r,i)=>{const y=530+i*95;
  [75,500,680].forEach((x,j)=>text(r[j],x,y,38,'start'));});
text('passed 2 of 3',750,870,60);
rect(100,930,1300,400);text('why did it fail?',750,1000,48);
lines(['the agent is wrong: fix the prompt or the tools','the case is wrong: fix the case','the grader is too strict: fix the grader','error: the run broke, not the agent'],150,1080,42,68);
const gy=1890,s=0.5;
person(150,gy,{s,mood:'neutral',look:1});person(1280,gy,{s,mood:'unsure',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('just delete that case.\nthen it is 100%.',610,1490,{to:[215,1555],size:44,maxW:600});
cBubble('then the score tells us\nnothing. i run it again.',790,1780,{to:[1225,1630],size:44,maxW:600});
cLabel('tuan',200,gy-170);cLabel('an',1322,gy-170);
signature();
