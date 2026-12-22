// size: 1500x2000
// out: comics/snowflake/images/4-04-ai-functions.png
// kit: tools/comic-kit.js
// Reader gets: an AI function reads text inside a SELECT, runs once per row and costs tokens, so use it only where a rule cannot do the job.
cCaption('a customer writes a message. no CASE statement can read that.',150,{size:60,maxW:1200});
rect(260,285,980,220);
text('Hi, order 42 arrived two days late',750,355,44);
text('and the box was damaged.',750,410,44);
text('Shawn',1180,475,44,'end');
line(456,371,647,371,{strokeWidth:3}); line(829,371,1103,371,{strokeWidth:3});
arrow([[750,510],[748,525],[750,542]]);
highlight(336,636,244,50);
const y0=frame(130,545,1240,400,'editor');
lines(["SELECT AI_EXTRACT(","  text => '...',","  responseFormat => {","    'order_id': 'What is the order number?',","    'problem':  'What went wrong with the order?'}",");"],180,y0+56,38,50);
arrow([[750,950],[752,968],[750,985]]);
rect(440,990,620,140);
text('order_id',480,1048,40,'start'); line(660,1053,1020,1053,{strokeWidth:2});
text('problem',480,1103,40,'start'); line(660,1108,1020,1108,{strokeWidth:2});
text('read along in the course',W/2,1175,38,'middle',GREY);
text('on a trial, AI features need a card on file',750,1222,38,'middle',GREY);
const gy=1910,s=0.44,head=gy-790*s;
person(370,gy,{s,pose:'wave',mood:'happy',look:1});
person(1120,gy,{s,pose:'rest',mood:'neutral',look:-1});
cLabel('linh',335,gy-180,{side:'left'}); cLabel('an',1155,gy-180);
cBubble('run it on\neverything!',300,1360,{to:[372,head],size:44,maxW:520});
cBubble('every row costs tokens.\nfirst i try it with LIMIT 5.',1020,1360,{to:[1118,head],size:44,maxW:700});
signature();
