// size: 2000x1125
// out: decks/analytics-stack/images/02-contents.png
// Reader gets: the deck has four chapters, from the big picture to using data, and slide 42 is the end.
text('what\u2019s inside',1000,115,80);
const rows=[
  ['the big picture','what a stack does, from app to dashboard','slides 3-9'],
  ['centralizing data','sources, loading, the warehouse, transforms','10-21'],
  ['data modeling','models, star schemas, grain, history','22-34'],
  ['using data','BI tools, metrics, self-service','35-41']];
const y0=330,dy=170;
highlight(60,y0-100,1880,168);   // chapter 1: start here
rows.forEach(([name,gist,range],i)=>{const y=y0+i*dy;
  ell(170,y-18,96,96,{strokeWidth:3});text(String(i+1),170,y+8,64);
  text(name,290,y-10,56,'start');
  text(gist,290,y+42,40,'start',GREY);
  text(range,1880,y-5,50,'end');
  if(i<3)line(150,y+75,1850,y+78,{strokeWidth:1.6,stroke:GREY});});
text('start here',960,y0-8,44,'start',GREY);
arrow([[945,y0-22],[900,y0-30],[860,y0-20]],{strokeWidth:2.6,stroke:GREY});
text('the end \u00b7 slide 42',170,1000,46,'start',GREY);
signature();
