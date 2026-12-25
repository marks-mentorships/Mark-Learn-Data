// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: CSV is text for people and has no types. Parquet keeps the types, packs each column, and lets a query skip most of the file. Hand over small files as CSV, keep the big ones as Parquet.
text('what an learned',W/2,200,96);
[['anyone can read a CSV,','but its types are a guess.'],['Parquet has a footer, so a query','can skip shelves and drawers.'],['a small file for a person: CSV.','programs read it often: Parquet.']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(548,1048,352,74);
rect(500,1010,940,650,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['CSV is plain text that anyone','can open, while Parquet stores','typed columns in row groups,','with a footer that lets a query','skip what it does not need.'],560,1225,52,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
