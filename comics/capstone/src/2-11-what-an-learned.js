// size: 1500x2000
// out: comics/capstone/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
highlight(150,815,520,66);
['a model is one select, dbt knows the order','money is decimal, time is UTC','clean first, then distinct','say what one row is','count the rows before and after a join']
  .forEach((s,i)=>{const y=480+i*125;ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,160,y,50,'start');});
const gy=1860,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'happy',look:1});
cBubble('i caught that one myself. who catches the next one?',890,1340,{to:[360,head],size:48,maxW:520,think:true});
cLabel('an',285,gy-220,{side:'left'});
signature();
