// size: 2000x1125
// out: decks/analytics-stack/images/37-ch3-key-concepts.png
// Reader gets: the ten terms of chapter 3, from the modeling layer to just-in-time modeling, with grain as the one to remember.
// glossary: cols = [[x,[[term,def],...]],...]; each entry = bullet, term (ink 48), definition (grey 38), rough separator
const glossary=(cols,y0,pitch,hl,hlW)=>cols.forEach(([x,items])=>items.forEach(([t,d],i)=>{const y=y0+i*pitch;
  if(t===hl)highlight(x-14,y-50,hlW,72);
  ell(x-34,y-14,14,14,{fill:INK,fillStyle:"solid",strokeWidth:1.5});
  text(t,x,y,48,"start");text(d,x,y+54,38,"start",GREY);
  if(i<items.length-1)line(x-50,y+pitch/2+20,x+800,y+pitch/2+20+(i%2?3:-3),{strokeWidth:1.8,stroke:"#bbb"});}));
text('key concepts: data modeling for analytics',1000,115,80);
text('chapter 3',1000,190,40,'middle',GREY);
glossary([[130,[['modeling layer','business logic defined once'],['model','a query plus meaning'],['lineage','models built on other models'],['fact table','events and their numbers'],['dimension','who, what, where, when']]],[1090,[['star schema','facts in the middle, dimensions around'],['grain','what one row means'],['SCD','how a dimension keeps its history'],['snapshot','a daily copy of a dimension'],['model just in time','model when people need it']]]],290,150,'grain',160);
signature();
