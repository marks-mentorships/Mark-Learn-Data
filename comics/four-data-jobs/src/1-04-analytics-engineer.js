// size: 1500x2000
// out: comics/four-data-jobs/images/1-04-analytics-engineer.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: the analytics engineer cleans, joins and tests the raw tables, and writes down what revenue means. The result is one table that everybody uses.
cCaption('vy turns three raw tables\ninto one that people can trust.',140,{size:64});
[['raw_bookings',250],['raw_payments',750],['raw_reviews',1250]].forEach(([t,x],i)=>{rect(x-190,320,380,92,{strokeWidth:3});text(t,x,380,46);
  arrow([[x,415],[x+(750-x)*0.35,480],[750+(i-1)*190,575]],{strokeWidth:3.4});});
highlight(66,752,1368,74);
fTable(60,670,[['id',110,'end'],['user_id',180,'end'],['state',310],['paid_vnd',255,'end'],['rating',160,'end'],['revenue_vnd',295,'end'],['...',70]],
  [[44,5,'checked_out','1,500,000',5,'1,500,000','...'],[45,9,'cancelled',0,'NULL',0,'...'],[46,28,'checked_out','6,600,000','NULL','6,600,000','...']],{size:44,rh:82,title:'clean_bookings'});
arrow([[640,1050],[690,1050],[720,1010]],{strokeWidth:2.8});text('46: two payments, one row',625,1064,42,'end');
text('NULL: there is no review',1436,642,40,'end',GREY);
// tests and rule
rect(60,1115,720,265,{strokeWidth:3});text('tests, every night',90,1175,46,'start',GREY);
fTick(125,1240,0.8);text('no booking is there twice',180,1255,46,'start');fTick(125,1320,0.8);text('no state is empty',180,1335,46,'start');
rect(60,1420,720,355,{strokeWidth:3});text('the rule for revenue_vnd',90,1480,46,'start',GREY);
lines(['a finished stay (checked_out)','counts its full price.','every other state counts 0.'],90,1560,46,74);
const gy=1790,s=0.48,head=gy-790*s;
person(1290,gy,{s,mood:'happy',look:-1});
cBubble('i write the rule down once. then we all count the same way.',1115,1185,{to:[1286,head-4],size:44,maxW:500});
text('vy, analytics engineer',1200,1858,46);
fHands('a clean table');
signature();
