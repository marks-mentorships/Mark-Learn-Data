// size: 1500x2000
// out: comics/airflow/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: The five ideas of chapter 3 in one place.
text('chapter 3',W/2,105,44,'middle',GREY);
cCaption('what an learned',220,{size:90});
rect(90,330,1320,860,{strokeWidth:3});
highlight(195,420,1060,70);
['a sensor waits, an asset update starts a dag','expand() makes one task per item','a branch chooses, a short circuit stops','all_done runs whatever happened','retry short outages, then raise the alarm'].forEach((s,i)=>{
  const y=470+i*160;ell(160,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(s,205,y,50,'start');});
const gy=1900,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('one machine is getting busy, though.',880,1365,{to:[375,head-6],size:48,maxW:500});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
