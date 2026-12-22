// size: 1500x2000
// out: comics/terminal/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:90});
highlight(585,852,495,66);
['brew on a mac, apt on ubuntu','on WSL, keep projects in ~, not in /mnt/c','uv gives each project its own libraries','share the .pub key, never the other one','git keeps history, gh talks to github'].forEach((t,i)=>{
  const y=450+i*150;ell(95,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,130,y,50,'start');});
const gy=1800,s=0.65,head=gy-790*s;
person(500,gy,{s,mood:'happy'});text('an',500,gy+90,56);
cBubble('i did not touch the mouse all morning.',960,1230,{to:[525,head],size:48,maxW:500,think:true});
signature();
