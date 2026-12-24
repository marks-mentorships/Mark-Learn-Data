// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: ask what ran out: memory, disk or time. Scale up before you scale out, because many machines also bring a shuffle, a planner and new ways to fail.
text('what an learned',W/2,200,96);
[['ask what ran out:','memory, disk or time.'],['is memory full? the disk can help.','one machine can do a lot.'],['many machines often move rows,','need a planner, and fail in new ways.']].forEach((ls,i)=>{
  const y=380+i*205;ell(170,y+18,110,110,{strokeWidth:3.4});text(String(i+1),170,y+40,64);lines(ls,275,y,58,74);});
highlight(610,1010,352,74);
rect(565,970,875,780,{strokeWidth:3.4});
text('in one breath:',622,1062,52,'start');
lines(['a single node is enough while','the work fits its disk and my','deadline, so i scale up first,','and go distributed only when','one machine is too small,','too slow or too busy.'],622,1185,52,92);
snvPaper(110,1520,80,30,2);snvPaper(113,1488,80,30,-3);
person(330,1545,{s:0.75,mood:'happy',look:1});
snvDesk(50,1540,440,290,{drawers:2});
cLabel('an',400,1440,{size:46});
signature();
