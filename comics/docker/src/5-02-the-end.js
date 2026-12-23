// size: 1500x2000
// out: comics/docker/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free Docker course is where you type these commands yourself.
text('the end',750,260,130);
cCaption('reading about it is not enough. run it.',390,{size:56,maxW:1300});
const gy=1060,s=0.5;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=170+i*290;person(x,gy,{s,mood:'happy',pose:n==='an'?'wave':'rest'});text(n,x,gy+80,52);});
frame(250,1200,1000,250,'terminal');
text('$ cd learn_docker',300,1345,46,'start');text('$ uv run docker-learn',300,1410,46,'start');
text('the course: docker',750,1550,50);
highlight(305,1585,890,66);
text('marklearndata.com/courses/#docker',750,1630,50);
cCaption('10 stages, mac and windows (WSL). the page shows how to install it.',1730,{size:44,maxW:1100,color:GREY});
signature();
