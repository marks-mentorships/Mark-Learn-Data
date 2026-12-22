// size: 1500x2000
// out: comics/ai-agents/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: an builds a small agent on a practice shop with known answers, not on the company's data.
cChapter('chapter 2','build one yourself','on a small practice shop first. the real bookings can wait.');
cyl(70,1080,260,300); text('snowflake',200,1260,48);
[['RAW_CUSTOMERS','100 rows'],['RAW_ORDERS','99 rows'],['RAW_PAYMENTS','113 rows']].forEach(([n,r],i)=>{
  const y=1020+i*155; rect(390,y,430,125,{strokeWidth:2.8}); text(n,605,y+55,42); text(r,605,y+103,38,'middle',GREY);
  line(335,1230,385,y+62,{strokeWidth:2.4});});
rect(1010,1170,370,240); line(1010,1240,1380,1240,{strokeWidth:2.4});
curve([[1110,1170],[1115,1100],[1195,1085],[1275,1100],[1280,1170]],{strokeWidth:5});
rect(1170,1220,50,42,{fill:'#fff',fillStyle:'solid'}); text('python',1195,1350,60);
cWrap('these numbers never change, so we can check the agent.',900,44).forEach((l,i)=>text(l,605,1590+i*60,44,'middle',GREY));
signature();
