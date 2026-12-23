// size: 1500x2000
// out: comics/ingestion/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
highlight(407,1062,453,66);
['retry what can heal, fix what is your mistake','wait longer each time, then give up loudly','small table: full load. big table: only changes',
 'follow updated_at, from the watermark on','load first, save the state last'].forEach((t,i)=>{const y=430+i*170;
  ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6}); text(t,170,y,50,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('some rows now come twice. is that really fine?',960,1470,{to:[335,head-6],size:46,maxW:620,think:true});
cLabel('an',280,1720,{side:'left'});
signature();
