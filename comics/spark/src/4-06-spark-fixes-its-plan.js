// size: 1500x2000
// out: comics/spark/images/4-06-spark-fixes-its-plan.png
// kit: tools/comic-kit.js
// Reader gets: with adaptive query execution, spark looks at the real sizes after a shuffle and merges tiny partitions.
cCaption('after a shuffle, spark makes 200 partitions. an has three cities.',150,{size:62});
for(let i=0;i<25;i++)rect(80+i*52,320,38,70,{strokeWidth:2.2,roughness:0.9});
text('...',1405,380,52,'middle');
text('200 partitions, most of them empty',W/2,460,46);
arrow([[750,495],[760,570],[750,645]],{stroke:BLUE,strokeWidth:4});
lines(['AQE: look at the real','sizes, then merge'],810,550,40,52);
rect(420,665,660,120,{strokeWidth:3.2});
text('Hanoi, Da Nang, Hoi An',750,742,50);
highlight(268,880,572,62);
lines(['HashAggregate','+- AQEShuffleRead coalesced','   +- Exchange hashpartitioning(city, 200)'],220,855,44,70);
text('on by default since spark 3.2',W/2,1090,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(330,gy,{s,pose:'think',look:1}); person(1140,gy,{s,mood:'happy',look:-1});
cLabel('tuan',280,gy-160,{side:'left'}); cLabel('an',1190,gy-160);
cBubble('who told it to merge them?',380,1280,{to:[335,head],size:48,maxW:420});
cBubble('nobody. it changes the plan while the job runs.',1070,1280,{to:[1140,head],size:46,maxW:520});
signature();
