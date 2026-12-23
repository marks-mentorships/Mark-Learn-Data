// size: 1500x2000
// out: comics/cicd/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you build these checks yourself.
text('the end',W/2,210,130);
cCaption('reading about a check is not enough. go and break one.',330,{size:56});
const gy=950,s=0.5;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=170+i*290;person(x,gy,{s,pose:n==='an'?'wave':'rest',mood:'happy'});text(n,x,gy+80,52);});
const t=frame(200,1100,1100,290,'terminal','terminal');
lines(['$ cd ~/learn_cicd','$ source .venv/bin/activate','$ cicd-learn'],250,t+65,44,68);
text('the free course: CI/CD',W/2,1500,50);
const url='https://marklearndata.com/courses/#cicd',w=976;
highlight(W/2-w/2-18,1540,w+36,68);text(url,W/2,1590,50);
text('10 stages, on mac and windows (WSL).',W/2,1700,42,'middle',GREY);
text('every check runs on your computer',W/2,1760,42,'middle',GREY);
signature();
