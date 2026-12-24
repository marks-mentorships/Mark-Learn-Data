// size: 1500x2000
// out: comics/index-vs-partition/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: three ways to make a query read less: an index, a partition, and clustering.
text('index, partition, cluster',750,250,108);
highlight(375,322,750,80);text('three ways to read less',750,382,60);
const y=720,w=360,h=690;
[['index',130,[3],[]],['partition',595,[2],['january','february','march','april']],
 ['cluster',1060,[3],['a a a','a a b','c c c','d d d']]].forEach(([n,x,open,labels])=>{
  text(n,x+w/2,570,72);
  cabinet(x,y,w,h,1,4,{open,labels,size:50,gap:22});});
// the index is a card on top of its cabinet, with an arrow down to one drawer
rect(60,610,150,190,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
[650,690,730,770].forEach((v,i)=>line(78,v,i===2?190:170,v,{strokeWidth:i===2?5:2.4}));
arrow([[110,802],[72,900],[74,1100],[134,1165]],{strokeWidth:3.4});
const gy=1930,s=0.56;
person(750,gy,{s,mood:'happy',look:0});
signature();
