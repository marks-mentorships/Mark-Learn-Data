// size: 1500x2000
// out: comics/tests-vs-contracts/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a data test looks at rows after they came in, a data contract is agreed before they are sent.
text('Data tests',W/2,210,130);text('vs data contracts',W/2,350,130);
highlight(222,432,1056,66);
text('agree before the door, or look behind it?',W/2,482,52);
const gy=1740,s=0.74;
line(60,gy,700,gy,{strokeWidth:3});line(870,gy,1440,gy,{strokeWidth:3});
kWall(790,640,gy-640,600,{w:70,brick:52});
// in front of the door: the contract
text('contract',420,730,64);
kPaper(300,770,240,310,true);
person(230,gy,{s,pose:'point',mood:'happy',look:1,to:[446,1455]});
kLeft(610,gy,{s,pose:'point',mood:'happy',look:1,to:[394,1455]});
// behind the door: the test
text('test',1080,930,64);
kTable(905,970,[['id',95,'end'],['amount_vnd',265,'end']],[['48','2,800,000'],['49','NULL'],['50','NULL']],{size:44,rh:82});
kLens(1190,1216,92,1280,1400);
kLeft(1385,gy,{s,pose:'point',mood:'neutral',look:1,to:[1280,1400]});
signature();
