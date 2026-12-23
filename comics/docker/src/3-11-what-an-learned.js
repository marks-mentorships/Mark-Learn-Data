// size: 1500x2000
// out: comics/docker/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['an image is layers: rare changes first,\nmy code last','ship the answer, leave the raw data\nand the secrets out','boxes find each other by name\non one network','in a box,\nlocalhost is the box itself','one compose.yaml in git,\nthe password in .env'];
highlight(148,978,608,62);
let y=440;
items.forEach((s,i)=>{const ls=s.split('\n');
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>{text(l,160,y+j*62,50,'start');});y+=ls.length*62+50;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'think',mood:'happy',look:1});
cBubble('the loader keeps knocking. can the stack wait for me?',900,1460,{to:[350,head],size:48,maxW:500,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
