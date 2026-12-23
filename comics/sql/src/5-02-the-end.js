// size: 1500x2000
// out: comics/sql/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you write these queries yourself.
text('the end',W/2,230,130);
text('reading a query is not enough. write one.',W/2,370,56);
const gy=950,s=0.5;
[['linh',170],['tuan',460],['an',750],['hoa',1040],['bao',1330]].forEach(([n,x])=>{
  person(x,gy,{s,mood:'happy',pose:n=='an'?'wave':'rest'});text(n,x,gy+60,44);});
frame(200,1090,1100,300,'terminal');
lines(['$ cd ~/learn_sql','$ source .venv/bin/activate','$ sql-learn'],250,1220,44,62);
text('the course: SQL',W/2,1490,50);
highlight(150,1525,1200,70);
text('https://marklearndata.com/courses/#sql',W/2,1575,50);
text('10 stages, 36 exercises, the same five tables.',W/2,1690,38,'middle',GREY);
text('free, on mac and windows (WSL). the page shows how to install it.',W/2,1745,38,'middle',GREY);
signature();
