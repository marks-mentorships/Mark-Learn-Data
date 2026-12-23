// size: 1500x2000
// out: comics/capstone/images/3-09-start-again-from-the-sixth.png
// kit: tools/comic-kit.js
// Reader gets: a backfill loads many days, oldest first, and after a failure you start again from the day that failed.
cCaption('a backfill loads many days in one go. this one stops in the middle.',130,{size:60,maxW:1100});
let ty=frame(40,300,1420,210,'terminal');
text('$ uv run python -m pipeline.backfill \\',80,ty+55,40,'start');text('--from 2020-01-01 --to 2020-01-10',120,ty+112,40,'start');
text('january',60,590,44,'start');
for(let i=0;i<10;i++){const x=55+i*140,m=x+60;
  rect(x,620,120,190,i>5?{strokeLineDash:[12,11],stroke:GREY}:{});text(String(i+1),m,680,48,'middle',i>5?GREY:INK);
  if(i<5){curve([[m-25,720],[m-8,740],[m+28,695]],{strokeWidth:5,roughness:0.8});text(['14','16','18','17','23'][i],m,790,42);}
  if(i===5){line(m-25,705,m+25,755,{strokeWidth:6});line(m+25,705,m-25,755,{strokeWidth:6});}}
ty=frame(40,900,1420,210,'terminal');
highlight(110,ty+75,360,54);
text('$ uv run python -m pipeline.backfill \\',80,ty+55,40,'start');text('--from 2020-01-06 --to 2020-01-10',120,ty+112,40,'start');
arrow([[860,ty+40],[870,880],[815,825]],{stroke:BLUE,strokeWidth:4});
text('each day is loaded, then the models are built once, at the end',750,1185,40,'middle',GREY);
const gy=1880,s=0.6,head=gy-790*s;
person(1100,gy,{s,mood:'happy',look:-1});
text('an',1100,gy+75,46);
cBubble('nothing to delete. nothing to clean. just go on.',620,1390,{to:[1050,head+20],size:48,maxW:520});
signature();
