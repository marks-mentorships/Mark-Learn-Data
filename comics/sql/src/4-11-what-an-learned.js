// size: 1500x2000
// out: comics/sql/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['OVER adds a column and keeps the rows','RANK shares a place, ROW_NUMBER never does','LAG looks at the row before','read a plan from the bottom up','Cross Product? a join condition is missing'];
highlight(450,832,490,66);
items.forEach((s,i)=>{const y=440+i*148;ell(138,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,180,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('it runs. and now i know why it\u2019s right.',880,1340,{to:[350,head],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
