// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: both kinds split a query over many machines; you buy the traditional one for its worst day, and rent the cloud one in parts that grow alone.
text('what an learned',W/2,220,92);
highlight(140,346,900,74);
[['a box is bought for its worst day.','on quiet days, much of it rests.'],['splitting one query over many machines','is old. the cloud rents them out.'],['rented compute can grow for an hour.','it must also learn to stop.']].forEach((it,i)=>{
  const y=400+i*200;ell(110,y-16,16,16,{fill:INK,fillStyle:'solid',strokeWidth:1});lines(it,160,y,54,70);});
line(110,975,1390,975,{strokeWidth:2.4});
text('in one breath:',110,1070,48,'start',GREY);
lines(['a traditional warehouse usually ties storage and','compute together in machines you own, while most','cloud ones separate them and you rent what you use.'],110,1150,50,72);
const gy=1890,s=0.62,head=gy-790*s;
person(1120,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('buy for the peak,\nor rent for the hour.',560,1590,{to:[1010,head+60],size:52,maxW:640});
cLabel('an',1120+75*s,gy-200*s);
signature();
