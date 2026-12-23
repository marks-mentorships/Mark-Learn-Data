// size: 1500x2000
// out: comics/python/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,105,44,'middle',GREY);
text('what an learned',750,200,90);
highlight(505,1055,425,62);
['one line works on a whole column','filter, merge, groupby: WHERE, JOIN, GROUP BY','change rows with .loc, in one step','count the rows after every step','a load must be safe to run twice'].forEach((t,i)=>{
  const y=420+i*170;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(t,170,y,48,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('but i still download the file myself.',850,1420,{to:[350,head-6],size:48,maxW:460,think:true});
cLabel('an',330-75*s,gy-300*s,{side:'left'});
signature();
