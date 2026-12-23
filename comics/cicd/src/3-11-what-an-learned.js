// size: 1500x2000
// out: comics/cicd/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,105,44,'middle',GREY);
text('what an learned',750,200,80);
highlight(175,872,1002,66);
['split jobs, and use needs for the order','a cache saves time, an artifact carries a file','a secret goes to one step','dbt build checks the data, not only the code','test before the join, build only what changed'].forEach((l,i)=>{
  const y=440+i*160;line(110,y-15,150,y-15,{strokeWidth:3});text(l,185,y,48,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('it is green. so who stops me when it is red?',900,1420,{to:[345,head-6],size:48,maxW:480,think:true});
cLabel('an',330-60*s,gy-380*s,{side:'left'});
signature();
