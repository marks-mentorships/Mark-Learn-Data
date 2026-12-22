// size: 1500x2000
// out: comics/git-github/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about a clean history, getting lost work back, and letting GitHub do the checks.
cChapter('chapter 4','clean, rescue, automate','the repo is busy now. an needs sharper tools.');
// tools behind the box front
[['rebase -i',300],['reflog',590],['bisect',880],['actions',1170]].forEach(([n,x],i)=>{const y=i%2?900:970;
  line(x-18,y+40,x-18,1180);line(x+18,y+40,x+18,1180);rect(x-120,y-40,240,90,{fill:'#fff',fillStyle:'solid'});text(n,x,y+20,46);});
ell(590,905,330,190,{stroke:BLUE,strokeWidth:3.6});
rect(150,1180,1200,240,{fill:'#fff',fillStyle:'solid',strokeWidth:4});line(150,1250,1350,1250);
rect(700,1225,100,55,{strokeWidth:3});
const gy=1880,s=0.55;person(750,gy,{s,mood:'happy'});cLabel('an',810,1730);
signature();
