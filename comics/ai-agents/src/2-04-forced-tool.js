// size: 1500x2000
// out: comics/ai-agents/images/2-04-forced-tool.png
// kit: tools/comic-kit.js
// Reader gets: when code needs data back, force a tool: the reply is then a dict with the keys you chose.
cCaption('code can\'t read a friendly paragraph. so an gives claude a form to fill in.',140,{size:62});
rect(220,310,1060,100); text('How many completed orders are in raw_orders?',750,374,42);
arrow([[750,420],[752,485],[750,550]]);
rect(610,560,280,140); text('claude',750,648,56);
arrow([[750,708],[752,755],[750,806]],{stroke:BLUE,strokeWidth:3.6});
rect(790,425,660,115,{strokeWidth:2}); lines(['tool_choice: {"type": "tool",','    "name": "record_question"}'],810,472,38,50);
highlight(515,996,310,56);
rect(220,815,1060,320); text('record_question',750,862,44); line(220,885,1280,885,{strokeWidth:2.2});
[['metric','count of orders'],['table','RAW_ORDERS'],['filters','["status = \'completed\'"]']].forEach(([k,v],i)=>{
  const y=938+i*66; text(k,270,y+44-10,40,'start',GREY); rect(500,y-8,720,56,{strokeWidth:1.8}); });
[['count of orders'],['RAW_ORDERS'],['["status = \'completed\'"]']].forEach(([v],i)=>text(v,530,972+i*66,40,'start'));
const gy=1890,s=0.5,head=gy-790*s;
person(180,gy,{s,pose:'think',mood:'unsure',look:1});
person(1300,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('tuan',225,gy-170);cLabel('an',1255,gy-170,{side:'left'});
cBubble('and if it wants to answer in text?',400,1290,{to:[190,head],size:44,maxW:520});
cBubble('it can\'t. it must fill in this form.',1080,1290,{to:[1295,head],size:44,maxW:480});
signature();
