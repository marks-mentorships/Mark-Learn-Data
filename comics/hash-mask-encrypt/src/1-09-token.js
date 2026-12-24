// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-09-token.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: tokenization swaps the number for a random token, and one list in a safe place knows which number it stands for. Delete one row there, and no table leads to the number any more.
cCaption('one more way: a token, a random stand-in.\nonly a safe knows which number it means.',130,{size:60,maxW:1420});
// two tables with the ticket
text('users',70,430,46,'start');rect(60,450,630,190,{strokeWidth:3.2});line(60,525,690,525,{strokeWidth:2.4});
[['id',85],['full_name',150],['phone',420]].forEach(([h,x])=>text(h,x,505,42,'start',GREY));text('7',85,598,44,'start');text('Tam Hoang',150,598,44,'start');hmTicket(545,583,250,'tk_7qm2x9',38);
text('call list',70,745,46,'start');rect(60,765,630,190,{strokeWidth:3.2});line(60,840,690,840,{strokeWidth:2.4});
[['called at',85],['phone',420]].forEach(([h,x])=>text(h,x,820,42,'start',GREY));text('09:15',85,913,44,'start');hmTicket(545,898,250,'tk_7qm2x9',38);
// the safe
rect(770,400,670,600,{strokeWidth:5});rect(795,425,620,550,{strokeWidth:2.6});[480,870].forEach(y=>rect(1440,y,20,60,{strokeWidth:3}));
[[840,1000],[1370,1000]].forEach(([x,y])=>line(x-30,y+9,x+30,y+9,{strokeWidth:7}));
text('the list',1050,495,50);ell(1355,480,70,70,{strokeWidth:3.4});line(1355,480,1375,458,{strokeWidth:4});
text('token',825,580,42,'start',GREY);text('phone',1110,580,42,'start',GREY);line(815,602,1395,602,{strokeWidth:2.4});
highlight(812,622,586,82);text('tk_7qm2x9',825,680,46,'start');text('0123 456 789',1110,680,42,'start');
[['tk_c40hzd',765],['tk_9wr3ea',850]].forEach(([t,y])=>{text(t,825,y,46,'start');hmScribble(1125,y-12,230);});
line(815,664,1398,660,{strokeWidth:5,stroke:BLUE});text('all made up',1105,935,40,'middle',GREY);
arrow([[698,585],[730,600],[757,640]],{strokeWidth:3});arrow([[698,890],[730,860],[757,800]],{strokeWidth:3});
const gy=1880,s=0.6,head=gy-790*s;
person(1240,gy-40,{s,look:-1,mood:'neutral'});person(230,gy,{s,look:1,mood:'happy'});
cBubble('please delete my phone number.',930,1210,{to:[1215,head-50],size:50,maxW:480});
cBubble('i delete one row. now\nno token leads to your\nnumber. your name and\nemail are another job.',710,1600,{to:[290,head+70],size:48,maxW:560});
cLabel('tuan',230+75*s,gy-50);cLabel('tam',1240+75*s,gy-40-200*s);
signature();
