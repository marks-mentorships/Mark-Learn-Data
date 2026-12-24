// size: 1500x2000
// out: comics/batch-vs-streaming/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: batch carries a pile of events over on a schedule, like a bucket once a night. A stream passes on each event as it comes, like a tap that is always open.
text('batch vs streaming',W/2,250,130);
highlight(385,318,730,86);
text('how long can an event wait?',W/2,380,52);
// left: tuan carries the bucket
const gy=1640,s=1.02,cx=270;
person(cx,gy,{s,look:1,mood:'happy'});
bvBucket(cx+44*s+112,1376,264,256,{handle:112,water:true,solid:true});
bvClock(500,760,95,6);
text('6:00',500,925,56);
text('once a night',370,1780,60);
// right: the tap that is always open
const sp=bvTap(1000,700,1.35,{pipe:180});
[60,190,320,450].forEach((d,i)=>bvDrop(sp[0],sp[1]+d+20,20));
bvBucket(sp[0],1470,330,170,{handle:0,water:true});
text('always open',sp[0],1780,60);
line(735,560,735,1700,{strokeWidth:2.4,stroke:GREY,strokeLineDash:[14,14],disableMultiStroke:true});
signature();
