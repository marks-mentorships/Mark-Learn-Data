// size: 1500x2000
// out: comics/terminal/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['the terminal is the window, the shell runs your commands','pwd: where am i?  ls: what is here?\ncd: go there','a path from / works anywhere, other paths start here','names that start with a dot are hidden: ls -la','lost? pwd, ls -la, cat, cd'];
let y=440;
items.forEach((s,i)=>{const ls=cWrap(s,1200,50);
  if(i===4)highlight(150,y-48,130,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+50;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('i have the file. now, what is in it?',850,1370,{to:[350,head],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
