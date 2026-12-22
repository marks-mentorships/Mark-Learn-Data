// size: 1500x2000
// out: comics/ai-agents/images/5-01-show-your-work.png
// kit: tools/comic-kit.js
// Reader gets: the finished agent answers in a sentence and shows its SQL, so a person can still check it.
cCaption('epilogue: linh asks the finished agent a question directly.',130,{size:62});
frame(50,300,1400,1070,'terminal');
text('uv run python -m exercises.stage8.analyst_agent',90,450,40,'start',GREY);
text('How many completed orders were paid by credit card?',90,540,42,'start');
highlight(80,590,1030,70);
text('37 completed orders were paid by credit card.',90,640,44,'start');
['SQL: SELECT COUNT(DISTINCT O.ID)','FROM LEARN_SNOWFLAKE.RAW.RAW_ORDERS O','JOIN LEARN_SNOWFLAKE.RAW.RAW_PAYMENTS P','ON P.ORDER_ID = O.ID',"WHERE O.STATUS = 'completed'","AND P.PAYMENT_METHOD = 'credit_card'",'[end_turn, 3 calls, 5900 tokens]']
  .forEach((t,i)=>text(t,[130,130,130,170,130,170,130][i],740+i*86,42,'start'));
text('next: the real bookings, with the same guards and a new test set.',750,1435,38,'middle',GREY);
const gy=1890,s=0.5;
person(150,gy,{s,mood:'happy',look:1});person(1280,gy,{s,mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('how do you know\nit is right?',545,1585,{to:[215,1555],size:46,maxW:500});
cBubble('read its SQL. and it\npassed the test.',880,1825,{to:[1225,1630],size:46,maxW:500});
cLabel('linh',200,gy-170);cLabel('an',1322,gy-170);
signature();
