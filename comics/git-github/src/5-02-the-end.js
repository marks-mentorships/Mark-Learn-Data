// size: 1500x2000
// out: comics/git-github/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the course where you can practise every command in it.
text('the end',750,520,130);
const gy=1300,s=0.5;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=190+i*280;person(x,gy,{s,pose:'wave',mood:'happy',look:Math.sign(2-i)});text(n,x,gy+90,52);});
let y=cCaption('commit small, say why,\nand ask before you merge',1530,{size:56,maxW:1150});
y=cCaption('practise every command from this comic\nin the free course:',y+80,{size:44,maxW:1150,color:GREY});
highlight(150,y+28,1200,70);
text('github.com/marks-mentorships/learn_git_github',750,y+78,48);
signature();
