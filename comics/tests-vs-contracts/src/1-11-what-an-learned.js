// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a contract check catches a renamed column or a wrong type before the data is sent, a test catches a zero price or a double row after it landed.
text('what an learned',W/2,200,96);
kTable(70,300,[['what goes wrong',470],['caught first by',430],['when',460]],
  [['a renamed column','contract check','before it is sent'],['a wrong type','contract check','before it is sent'],
   ['a price of 0','data test','after it landed'],['a booking twice','data test','after it landed']],{size:50,rh:100});
line(70,600,1430,600,{strokeWidth:2,stroke:GREY});
highlight(548,948,352,74);
rect(500,910,940,690,{strokeWidth:3.4});
text('in one breath:',560,1000,52,'start');
lines(['a test finds bad rows after they','landed. a contract is agreed','before the data is sent, so a','change of shape can stop in the','app. contracts for what others','send you, tests for what is inside.'],560,1110,50,84);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
