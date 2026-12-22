// size: 1500x2000
// out: comics/snowflake/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the reader can do every step in the free course on their own trial account.
cCaption('the end',220,{size:130});
cCaption('now do it yourself,\non your own trial account',370,{size:60,maxW:1300});
rect(120,500,1260,150);
highlight(150,545,1200,66);
text('github.com/marks-mentorships/learn_snowflake',750,592,48);
line(750,650,750,720,{strokeWidth:5});
const y0=frame(350,720,800,250,'terminal');
lines(['$ uv sync','$ uv run snowflake-learn'],410,y0+68,46,66);
const gy=1640,s=0.5;
[[170,'linh'],[460,'tuan'],[750,'an'],[1040,'hoa'],[1330,'bao']].forEach(([x,n])=>{person(x,gy,{s,pose:'wave',mood:'happy'});text(n,x,gy+90,52);});
cCaption('you need basic SQL and a terminal. choose Enterprise and AWS when you sign up.',1830,{size:38,maxW:1000,color:GREY});
signature();
