// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: replication copies all the data, for more readers and a spare. Sharding splits the data, for more writes and more room. First a bigger machine, then copies, and shards last.
text('what an learned',W/2,200,96);
[['a copy holds everything. it helps','the readers, and it is a spare.'],['a shard holds a part. it helps with','too many changes and too much data.'],['the key decides which machine','gets the question. choose it well.']].forEach((ls,i)=>{
  const y=390+i*215;ell(170,y+18,110,110,{strokeWidth:3.4});text(String(i+1),170,y+40,64);lines(ls,270,y,56,76);});
highlight(548,1048,372,74);
rect(500,1010,940,680,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['replication copies all the data','for more reads and a spare,','sharding splits it for more writes','and more room: first a bigger','machine, then copies, shards last.'],560,1225,52,92);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
