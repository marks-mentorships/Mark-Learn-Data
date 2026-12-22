// size: 1500x2000
// out: comics/git-github/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: which undo fits which mistake, and what branches and merges do.
text('chapter 2',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
highlight(95,862,1310,140);
text('where is the mistake?',W/2,375,52);
rect(90,420,1320,590,{strokeWidth:3});
[560,710,860].forEach(y=>line(90,y,1410,y,{strokeWidth:1.8,stroke:GREY}));
line(670,420,670,1010,{strokeWidth:2});
[['in a file, not staged',['git restore <file>']],['staged by mistake',['git restore --staged <file>']],
 ['last commit, not shared',['git commit --amend','or git reset']],['already shared',['git revert <hash>']]].forEach(([a,c],i)=>{
  const y=505+i*150;text(a,120,y,44,'start');
  c.forEach((l,j)=>text(l,700,y+(c.length>1?-28+j*56:0),42,'start'));});
text('a branch is a label. a conflict is a question.',W/2,1140,48);
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cLabel('an',285,gy-170,{side:'left'});
cBubble('all of this lives on one laptop. that worries me.',930,1420,{to:[350,head],size:50,maxW:520});
signature();
