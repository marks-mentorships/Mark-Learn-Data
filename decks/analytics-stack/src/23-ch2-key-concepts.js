// size: 2000x1125
// out: decks/analytics-stack/images/23-ch2-key-concepts.png
// Reader gets: the ten terms of chapter 2, from incremental load to the DAG, with ELT as the idea that matters most.
// glossary: cols = [[x,[[term,def],...]],...]; each entry = bullet, term (ink 48), definition (grey 38), rough separator
const glossary=(cols,y0,pitch,hl,hlW)=>cols.forEach(([x,items])=>items.forEach(([t,d],i)=>{const y=y0+i*pitch;
  if(t===hl)highlight(x-14,y-50,hlW,72);
  ell(x-34,y-14,14,14,{fill:INK,fillStyle:"solid",strokeWidth:1.5});
  text(t,x,y,48,"start");text(d,x,y+54,38,"start",GREY);
  if(i<items.length-1)line(x-50,y+pitch/2+20,x+800,y+pitch/2+20+(i%2?3:-3),{strokeWidth:1.8,stroke:"#bbb"});}));
text('key concepts: centralizing data',1000,115,80);
text('chapter 2',1000,190,40,'middle',GREY);
glossary([[130,[['incremental load','copy only the new rows'],['OLTP','many tiny queries from the app'],['OLAP','a few heavy questions over many rows'],['columnar storage','read only the columns you need'],['data warehouse','joins sources, spares production']]],[1090,[['data lake','a cheap bucket of raw files'],['ELT','load raw, transform inside the warehouse'],['transformation','a SELECT saved as a table'],['materialized view','a saved result, refreshed on a schedule'],['DAG','run transforms in dependency order']]]],290,150,'ELT',140);
signature();
