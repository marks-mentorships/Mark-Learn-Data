// size: 1500x2000
// out: comics/analytics-stack/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['data starts in the app db:\nevery click becomes a row.','heavy reports go to a read replica,\nnot the app db.',
  'nosql data gets copied\ninto sql before analysis.','every stack does three jobs:\ncollect, process, present.',
  'a modern stack loads raw data into\na warehouse, then cleans it there.'];
let y=440;
items.forEach((s,i)=>{const ls=cWrap(s,1200,50);
  if(i===3)highlight(150,y+62-48,cWidth(ls[1],50)+40,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+50;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('next: build that warehouse.',880,1460,{to:[350,head],size:48,maxW:420,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
