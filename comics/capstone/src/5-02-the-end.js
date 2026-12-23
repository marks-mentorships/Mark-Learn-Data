// size: 1500x2000
// out: comics/capstone/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you build this stack yourself.
text('the end',W/2,300,130);
cCaption('you have seen every step. now build it.',460,{size:56,maxW:1300});
rect(90,620,1320,430);
text('the course: capstone',W/2,715,50);
highlight(140,765,1220,72);text('https://marklearndata.com/courses/#capstone',W/2,815,50);
cCaption('10 stages, on your own laptop. mac, or windows with WSL. no cloud account needed.',915,{size:50,maxW:1200,color:GREY});
const gy=1700,s=0.5;
[['linh',170],['tuan',460],['an',750],['hoa',1040],['bao',1330]].forEach(([n,x])=>{person(x,gy,{s,pose:n==='an'?'wave':'rest',mood:'happy'});text(n,x,gy+90,50);});
signature();
