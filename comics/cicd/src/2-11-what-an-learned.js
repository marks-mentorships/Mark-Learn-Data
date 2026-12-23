// size: 1500x2000
// out: comics/cicd/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,80);
highlight(160,1030,935,68);
['a good test fails when the code is wrong','test the edges, and the row that must not count','a workflow: event, job, steps, runner','the machine is empty: copy, install, check','never trust a check i have not seen red']
  .forEach((a,i)=>{const y=440+i*160;line(100,y-15,140,y-15,{strokeWidth:3.5});text(a,170,y,48,'start');});
const gy=1800,s=0.65,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
text('an',300,gy+85,52);
cBubble('the code is checked. nobody has looked at the data yet.',930,1340,{to:[350,head+10],size:46,maxW:500,think:true});
signature();
