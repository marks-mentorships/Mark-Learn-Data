// size: 1500x2000
// out: comics/ai-agents/images/1-04-clear-prompt.png
// kit: tools/comic-kit.js
// Reader gets: a good prompt names the model, the problem, the test and what must not change.
cCaption('first try: a short prompt. the agent has to guess the rest.',150,{size:62,maxW:1150});
const t1=frame(230,330,780,200,'terminal');text('fix the model',280,t1+80,44,'start');
line(1070,385,1150,475,{strokeWidth:7});line(1150,385,1070,475,{strokeWidth:7});
const t2=frame(50,610,1040,480,'terminal');
highlight(80,t2+303,670,66);
['fct_orders double counts refunds.','Add a test that fails, then fix','the join in int_payments.','Do not change other models.']
  .forEach((l,i)=>{const y=t2+90+i*88;text(l,90,y,44,'start');line(1105,y-14,1150,y-14,{strokeWidth:2.4,stroke:GREY});
    text(['the problem','the test','the place','the limit'][i],1170,y,42,'start',GREY);});
line(1150,640,1190,690,{strokeWidth:7});line(1190,690,1280,590,{strokeWidth:7});
const gy=1880,s=0.55,head=gy-790*s;
person(750,gy,{s,pose:'rest',mood:'happy'});
cBubble('say what is wrong, where, and what to leave alone.',750,1240,{to:[750,head],size:46,maxW:640});
cLabel('an',810,gy-200);
signature();
