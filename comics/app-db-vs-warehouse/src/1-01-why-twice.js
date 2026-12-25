// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-01-why-twice.png
// kit: tools/comic-kit.js
// Reader gets: a booking often lives in two places: in the database behind the app, and as a copy in the warehouse, a database for questions.
cCaption('an finds booking 44 in the app database.\nand again in the warehouse.',150,{maxW:1380});
[[50,'app database','the app runs on this one'],[980,'warehouse','a database for questions']].forEach(([x,n,g])=>{
  cyl(x,560,470,600,{strokeWidth:3.6});
  rect(x+55,750,360,270,{strokeWidth:3});text('booking 44',x+235,820,54);line(x+55,848,x+415,848,{strokeWidth:2.2});
  text('checked_out',x+235,912,48);text('1,500,000',x+235,982,48);
  text(n,x+235,1235,56);text(g,x+235,1290,38,'middle',GREY);});
person(750,1200,{s:0.72,look:0,mood:'unsure',pose:'think'});
text('an, analyst',750,1260,44);
cBubble('the same booking,\ntwice? what a waste.',750,420,{to:[750,640],size:46,maxW:640});
arrow([[330,1320],[480,1385],[750,1410],[1020,1385],[1165,1322]],{stroke:BLUE,strokeWidth:4});
text('a copy',750,1366,48);
const gy=1860,s=0.52,head=gy-790*s;
person(190,gy,{s,look:1,mood:'happy'});
cBubble('wait. look at who asks,\nand what they ask.',740,1590,{to:[250,head+60],size:54,maxW:720});
cLabel('tuan, engineer',190+75*s,gy-140*s);
signature();
