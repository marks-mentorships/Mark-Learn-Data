// size: 1500x2000
// out: comics/git-github/images/3-07-close-an-issue.png
// kit: tools/comic-kit.js
// Reader gets: an issue is a note about work to do, and writing "Closes #2" in a pull request closes the issue when it merges into main.
cCaption('linh cannot write sql. but she can write down what she needs.',150,{size:62,maxW:1200});
const issue=(x,st)=>{rect(x,330,410,340);lines(['#2  What does','pending mean?'],x+30,400,42,55);text('opened by linh',x+30,535,38,'start',GREY);
  rect(x+100,570,210,70,{strokeWidth:4});text(st,x+205,620,44);};
issue(60,'open');issue(1030,'closed');
highlight(580,540,240,66);
rect(545,330,410,340);lines(['#3  Add','definitions page'],575,400,42,55);text('Closes #2',700,587,44);
arrow([[690,690],[490,760],[290,690]],{stroke:BLUE,strokeWidth:4});
rect(330,790,840,300);text('DEFINITIONS.md',750,865,48);line(370,895,1130,895,{strokeWidth:2});
text('revenue: the sum of paid orders.',750,965,44);text('pending: ordered, not paid yet.',750,1035,44);
const gy=1890,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'happy',look:1});person(1240,gy,{s,mood:'neutral',look:-1});
cLabel('linh',215,gy-200,{side:'left'});cLabel('an',1285,gy-200);
cBubble('so i open an issue instead of a chat message?',410,1270,{to:[275,head],size:44,maxW:520});
cBubble('yes. and it closes itself when the work lands.',1100,1270,{to:[1230,head],size:44,maxW:500});
signature();
