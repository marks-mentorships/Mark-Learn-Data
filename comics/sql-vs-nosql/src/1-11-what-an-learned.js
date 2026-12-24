// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: SQL keeps each fact once and joins it when you ask. a document store keeps what one screen needs together. tables for open questions, documents for the same read again and again.
text('what an learned',W/2,200,96);
[['SQL keeps each fact once, in tables.','joins put them together when you ask.'],['a document holds what one screen needs.','a copied name must change in every copy.'],['NoSQL is a family, not one thing.','not sure? start with tables.']].forEach((ls,i)=>{
  const y=380+i*215;num(i+1,165,y+22,54);lines(ls,275,y,58,76);});
paper(500,1030,940,690,{fold:95,sw:4});
highlight(548,1078,352,74);
text('in one breath:',560,1130,52,'start');
lines(['take SQL tables when you do','not know the questions yet,','because tables can be joined in','new ways, and a document store','when you always read the same','thing as a whole.'],560,1240,52,80);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
