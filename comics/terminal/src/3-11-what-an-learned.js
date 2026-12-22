// size: 1500x2000
// out: comics/terminal/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['a script needs an x to run:\nchmod +x','command not found:\nnot in any PATH folder','ctrl + c stops the command\nin front of you',
  'alias, export and PATH lines live\nin ~/.zshrc or ~/.bashrc','back it up first.\nsource reads it again'];
let y=440;
items.forEach((s,i)=>{const ls=cWrap(s,1200,50);
  if(i===4)highlight(148,y-48,390,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+50;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'happy',look:1});
cBubble('it works on my laptop. only on my laptop.',900,1450,{to:[350,head],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
