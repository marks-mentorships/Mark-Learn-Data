// size: 1500x2000
// out: comics/python/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,190,48,'middle',GREY);
text('what an learned',W/2,310,92);
highlight(855,892,462,66);
['a function: write it once, call it by name','return gives a value back, print only shows it','CSV is all text, JSON knows numbers','catch the error you expect, count the bad rows','wrong file? raise an error and stop'].forEach((s,i)=>{
  const y=500+i*150;ell(150,y-16,24,24,{fill:INK,fillStyle:'solid'});text(s,200,y,48,'start');});
const gy=1850,s=0.62,head=gy-790*s;
person(380,gy,{s,mood:'happy',look:1});
cBubble('i still write a loop for every question.',930,1330,{to:[450,head+10],size:48,maxW:500,think:true});
cLabel('an',430,1690);
signature();
