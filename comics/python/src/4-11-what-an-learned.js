// size: 1500x2000
// out: comics/python/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',750,190,48,'middle',GREY);text('what an learned',750,310,90);
highlight(652,862,272,58);
['check the status code, then read the data','collect every page, compare with the total','retry a busy server, then give up','test both sides of every edge','all or nothing, and an honest exit code'].forEach((t,i)=>{const y=520+i*130;ell(180,y-15,24,24,{fill:INK,fillStyle:'solid'});text(t,240,y,48,'start');});
const gy=1880,s=0.65,head=gy-790*s;
person(420,gy,{s,mood:'happy',look:1});cLabel('an',500,1720);
cBubble('tomorrow morning i do nothing. i hope.',860,1270,{to:[450,head-5],size:48,maxW:520,think:true});
signature();
