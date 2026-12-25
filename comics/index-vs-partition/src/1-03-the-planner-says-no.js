// size: 1500x2000
// out: comics/index-vs-partition/images/1-03-the-planner-says-no.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: when a question needs most of the rows, the planner of Postgres ignores the index and reads the whole table from start to end (a sequential scan), because that is cheaper.
cCaption('linh, founder, adds up the money of finished stays.\nPostgres does not use the index on state.',150,{size:56,maxW:1500});
frame(150,300,1200,205,'editor');lines(['SELECT sum(amount_vnd) FROM bookings',"WHERE state = 'checked_out'"],195,425,44,56);
const strip=(y)=>{for(let i=0;i<8;i++)drawer(430+i*125,y,100,110,{open:true,sw:2.6});};
// way 1: straight through
text('way 1: open every drawer of the table',70,600,48,'start');
strip(690);arrow([[90,765],[200,760],[300,765],[410,765]],{strokeWidth:5});
arrow([[430,880],[750,886],[1100,880],[1410,882]],{strokeWidth:5});
highlight(990,552,460,68);text('147,800 pages, 0.46 s',1430,602,42,'end');
// way 2: first the list, then still every drawer
text('way 2: use the index',70,990,48,'start');text('154,469 pages, 0.64 s',1430,992,42,'end');
rect(60,1090,280,260,{strokeWidth:3});['checked_in','checked_out','checked_out','checked_out','...'].forEach((t,i)=>text(t,82,1137+i*48,38,'start',i?INK:GREY));
strip(1190);
curve([[345,1190],[375,1180],[385,1120],[415,1095]],{strokeWidth:4});line(415,1095,1360,1095,{strokeWidth:4});
for(let i=0;i<8;i++)arrow([[480+i*125,1097],[482+i*125,1135],[480+i*125,1178]],{strokeWidth:3});
text('the list, and then still every drawer',920,1395,42);
const gy=1910,s=0.56,head=gy-790*s;
person(260,gy,{s,mood:'neutral',look:1});
cLabel('the planner in Postgres',310,1850);
cBubble('78% of the rows match.\nthey are in every drawer.',870,1610,{to:[300,head+20],size:48,maxW:700});
text('measured on one laptop, 10 million made-up bookings',70,1968,38,'start',GREY);
signature();
