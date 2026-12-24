// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: a star schema keeps facts and dimensions in separate tables, one big table joins them in advance. Build the star first, and make big tables from it.
text('what an learned',W/2,200,96);
[['the star keeps each home once.','a join finds it when you ask.'],['the big table writes it on every row.','no join, but more space.'],['one table, one kind of row.','mix two, and money can count twice.']].forEach((ls,i)=>{
  const y=370+i*205;ell(170,y+18,110,110,{strokeWidth:3.4});text(String(i+1),170,y+40,64);lines(ls,275,y,58,74);});
rect(470,1010,960,640,{strokeWidth:3.4});highlight(508,1046,378,74);
text('in one breath:',525,1100,54,'start');
lines(['a star schema keeps facts and','dimensions in separate tables, one','big table joins them in advance,','so i build the star first and make','big tables from it for readers.'],525,1220,52,86);
person(240,1870,{s:0.88,look:1,mood:'happy'});cLabel('an',315,1780,{size:46});
signature();
