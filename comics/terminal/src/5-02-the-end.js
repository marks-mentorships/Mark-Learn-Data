// size: 1500x2000
// out: comics/terminal/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you type these commands yourself.
text('the end',750,240,130);
cCaption('reading about it is not enough. type it.',370,{size:56,maxW:1300});
const gy=980,s=0.5;
[['linh',170],['tuan',460],['an',750],['hoa',1040],['bao',1330]].forEach(([n,x])=>{person(x,gy,{s,pose:n==='an'?'wave':'rest',mood:'happy'});text(n,x,gy+80,50);});
let y=frame(200,1130,1100,330,'terminal');
lines(['$ cd ~/learn_terminal','$ source .venv/bin/activate','$ terminal-learn'],240,y+70,44,72);
text('the course: learn terminal',750,1540,50);
highlight(250,1575,1000,66);text('github.com/marks-mentorships/learn_terminal',750,1625,46);
text('8 stages, mac and windows (WSL). the README shows how to install it.',750,1720,38,'middle',GREY);
signature();
