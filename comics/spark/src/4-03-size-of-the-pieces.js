// size: 1500x2000
// out: comics/spark/images/4-03-size-of-the-pieces.png
// kit: tools/comic-kit.js
// Reader gets: bigger input partitions mean fewer, heavier tasks; smaller ones mean more, lighter tasks.
cCaption('how big should one piece of the log be?',150,{size:64,maxW:1400});
text('the 20 GB log, cut two ways',W/2,250,46,'middle',GREY);
const bar=(y,n)=>{rect(100,y,1300,130,{strokeWidth:3.2});for(let i=1;i<n;i++)line(100+i*1300/n,y,100+i*1300/n,y+130,{strokeWidth:2,roughness:0.8});};
bar(290,32);
text('128 MB each (the default)',100,490,46,'start'); text('about 160 tasks',1400,490,46,'end');
highlight(1070,712,345,68);
bar(550,16);
text('256 MB each',100,760,46,'start'); text('about 80 tasks',1400,760,46,'end');
lines(['spark.sql.files.maxPartitionBytes','    = 256 * 1024 * 1024'],430,870,44,60);
cCaption('too small: time lost on starting tasks.\ntoo big: tasks run short of memory.',1020,{size:44,color:GREY});
const gy=1900,s=0.5,head=gy-790*s;
person(320,gy,{s,pose:'think',look:1}); person(1140,gy,{s,look:-1});
cLabel('tuan',270,gy-160,{side:'left'}); cLabel('an',1190,gy-160);
cBubble('so bigger is better?',370,1270,{to:[325,head],size:48,maxW:380});
cBubble('fewer tasks, but each one is heavier. i test and compare.',1070,1270,{to:[1140,head],size:46,maxW:560});
signature();
