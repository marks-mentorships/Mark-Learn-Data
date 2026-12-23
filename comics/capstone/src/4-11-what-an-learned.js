// size: 1500x2000
// out: comics/capstone/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['the schedule says when, the code says what','load a day only when it is over','say what the number means, and how old it is','a test must be able to fail','done means a stranger can run it'];
highlight(440,460+4*135-48,515,66);
items.forEach((t,i)=>{const y=460+i*135;ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(t,160,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('i knew every piece. now i know how they fit.',870,1330,{to:[350,head],size:48,maxW:620,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
