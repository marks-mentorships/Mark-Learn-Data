// size: 1500x2000
// out: comics/git-github/images/1-03-git-github-gh.png
// kit: tools/comic-kit.js
// Reader gets: Git is the history tool on your computer, GitHub is the website that hosts repos, and gh is GitHub's command-line tool.
cCaption('tuan has a fix for that. first, three names that sound alike.',170,{size:64,maxW:1200});
highlight(215,400,130,90);
[[60,'git','saves the history.\nruns on your laptop.\nworks offline.'],[540,'gh','github\u2019s command-line tool.\nruns in your terminal.'],[1020,'github','a website that hosts repos.\nruns on github.com.']].forEach(([x,n,d])=>{
  rect(x,350,420,450,{strokeWidth:3});text(n,x+210,470,76);
  lines(cWrap(d,400,40),x+210,570,40,56,'middle');});
[[75,825,75,865],[75,865,960,865],[960,865,960,825],[510,865,510,895]].forEach(a=>line(...a,{strokeWidth:3}));
text('your laptop',510,950,50);
const gy=1890,s=0.55,head=gy-790*s;
person(290,gy,{s,pose:'point',mood:'happy',look:1,to:[290+200*s,gy-730*s]});
person(1210,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('start with git. it needs no internet and no account.',480,1175,{to:[290,head],size:46,maxW:500});
cBubble('so github comes later?',1110,1200,{to:[1200,head],size:46,maxW:340});
cLabel('tuan',350,1720);cLabel('an',1150,1720,{side:'left'});
signature();
