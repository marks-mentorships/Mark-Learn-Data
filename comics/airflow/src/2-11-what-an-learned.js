// size: 1500x2000
// out: comics/airflow/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: The five ideas of chapter 2 in one place.
text('chapter 2',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
rect(130,340,1240,850); line(130,340,130,1190);
highlight(225,1045,1100,70);
['logins live in connections, not in code','operator: what to do. hook: how to connect','XCom carries small values, not tables','cron is in UTC unless you say so','a run owns a window, and a re-run replaces it'].forEach((t,i)=>{
  const y=450+i*162;ell(195,y-14,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(t,240,y,46,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cLabel('an',280,gy-220,{side:'left'});
cBubble('it runs on time. but what if the data is late?',900,1420,{to:[380,head+10],size:48,maxW:500});
signature();
