// size: 1500x2000
// out: comics/docker/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['an image is the package, a container is one run of it','flags go before the image, the command goes after',
  'stopped is not gone: docker ps -a','exit code 0 is success, the log says the rest','logs, exec, inspect, cp: look before you guess'];
let y=440;
highlight(686,1010,546,54);
items.forEach((s,i)=>{const ls=cWrap(s,1200,50);ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});y+=ls.length*62+60;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('the box is closed. how does anybody reach it?',910,1370,{to:[350,head],size:48,maxW:480,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
