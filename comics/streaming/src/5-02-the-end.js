// size: 1500x2000
// out: comics/streaming/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you run the broker and break the pipeline yourself.
text('the end',750,260,130);
cCaption('now start a broker, and pull the plug yourself.',390,{size:56,maxW:900});
rect(110,590,1280,400,{strokeWidth:4});
text('the course: learn streaming',750,680,56);
highlight(175,718,1150,72);
text('https://marklearndata.com/courses/#streaming',750,772,48);
text('10 stages. everything runs on your own computer,',750,875,40,'middle',GREY);
text('with docker and python. no account, no cloud.',750,930,40,'middle',GREY);
[0,1,2,3].forEach(i=>rect(460+i*110,1110,90,90,{strokeWidth:3}));
rect(910,1090,90,90,{strokeWidth:3});line(930,1055,920,1078);line(975,1052,968,1076);
const gy=1780,s=0.5;
[[170,'linh',1],[460,'tuan',1],[750,'an',0],[1040,'hoa',-1],[1330,'bao',-1]].forEach(([x,n,look])=>{
  person(x,gy,{s,pose:n==='an'?'wave':'rest',mood:'happy',look});text(n,x,gy+90,52);});
signature();
