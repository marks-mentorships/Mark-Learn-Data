// size: 1500x2000
// out: comics/ingestion/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=[['dlt makes the tables,','you choose merge and the key'],['say which changes must','stop the load'],['never hide an error','from the scheduler'],['a green run still needs checks'],['backfill in windows','that meet exactly']];
let y=450;
items.forEach((ls,i)=>{if(i===2)highlight(150,y-48,485,64);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+55;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('tuan\u2019s old script can retire now.',900,1420,{to:[350,head],size:48,maxW:480,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
