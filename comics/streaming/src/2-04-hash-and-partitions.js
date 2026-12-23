// size: 1500x2000
// out: comics/streaming/images/2-04-hash-and-partitions.png
// kit: tools/comic-kit.js
// Reader gets: a key's partition is the remainder of its hash divided by the partition count, so changing the hash or the count can move a key.
cCaption('how does a key find its partition? a small sum, with two ways to break it.',130,{size:60});
text('partition = hash(key) % number of partitions',W/2,350,56);
rect(690,395,120,70); text('1006',750,443,44);
[[260,'murmur2 % 3','2'],[750,'murmur2 % 6','5'],[1240,'CRC32 % 6','0']].forEach(([x,f,r])=>{
  arrow([[750+(x-750)*0.12,470],[750+(x-750)*0.6,505],[x,565]],{strokeWidth:2.8});
  rect(x-180,575,360,120,{strokeWidth:3.4}); text(f,x,650,44);
  arrow([[x,700],[x+2,735],[x,775]],{strokeWidth:2.8});
  rect(x-55,785,110,110); text(r,x,865,72);});
lines(['you added partitions:','old messages stay,','new ones go here'],750,950,40,50,'middle');
lines(['another program','with another hash'],1240,950,40,50,'middle');
lines(['java and rpk use murmur2. python\u2019s confluent-kafka',"uses CRC32, unless you set this:"],W/2,1140,42,54,'middle',GREY);
highlight(370,1228,760,70);
text('"partitioner": "murmur2_random"',W/2,1278,48);
text('you can add partitions, never remove them',W/2,1360,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1}); person(1330,gy,{s,pose:'think',mood:'unsure',look:-1});
cLabel('tuan',215,gy-190); cLabel('an',1285,gy-190,{side:'left'});
cBubble('same key, three different places.',850,1502,{to:[1290,head+45],size:44,maxW:500});
cBubble('so agree on the hash and the count before you start.',700,1783,{to:[220,head+70],size:44,maxW:420});
signature();
