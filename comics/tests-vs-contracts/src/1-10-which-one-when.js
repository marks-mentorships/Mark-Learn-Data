// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: tests for your own tables, a contract with the people who send you data, and a contract of your own when others build on your table.
cCaption('put a contract where data changes hands.\nput tests where the rows are.',130,{size:60,maxW:1400});
const card=(y,name,why)=>{rect(60,y,1380,350,{strokeWidth:3.2});text(name,500,y+85,48,'start');text('take this when',500,y+150,42,'start',GREY);
  why.forEach((l,i)=>text(l,500,y+215+i*60,44,'start'));};
// a small table with a lens on it
const tested=(x,y)=>{rect(x,y,130,120,{strokeWidth:3});line(x,y+36,x+130,y+36,{strokeWidth:2.4});[64,92].forEach(d=>line(x,y+d,x+130,y+d,{strokeWidth:1.6,stroke:GREY}));
  kLens(x+92,y+78,32,x+146,y+146);};
const wall=(x,y)=>kWall(x,y,270,120,{w:30,brick:28,leaf:34});
card(300,'tests',['one team builds the table','and reads it.']);tested(195,410);
highlight(484,718,896,72);
card(684,'a contract with the sender, then tests',['another team or company','sends you the data.']);
kPaper(90,780,95,125,true);wall(238,722);tested(300,800);
card(1068,'tests, and a contract for your readers',['customers or other teams','use your table.']);
tested(85,1184);kPaper(250,1164,95,125,true);wall(405,1106);
const gy=1890,s=0.53,head=gy-790*s;
person(200,gy,{s,look:1,mood:'happy'});cLabel('an',250,gy-95);
cBubble('another company may not run my check. then i check the columns at my door.',850,1650,{to:[255,head+55],size:46,maxW:640});
signature();
