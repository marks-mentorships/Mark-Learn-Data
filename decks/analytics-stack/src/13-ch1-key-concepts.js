// size: 2000x1125
// out: decks/analytics-stack/images/13-ch1-key-concepts.png
// Reader gets: the six terms of chapter 1: the analytics stack, its sources, read replica, nosql database, data warehouse and BI tool.
// glossary: cols = [[x,[[term,def],...]],...]; each entry = bullet, term (ink 48), definition (grey 38), rough separator
const glossary=(cols,y0,pitch,hl,hlW)=>cols.forEach(([x,items])=>items.forEach(([t,d],i)=>{const y=y0+i*pitch;
  if(t===hl)highlight(x-14,y-50,hlW,72);
  ell(x-34,y-14,14,14,{fill:INK,fillStyle:"solid",strokeWidth:1.5});
  text(t,x,y,48,"start");text(d,x,y+54,38,"start",GREY);
  if(i<items.length-1)line(x-50,y+pitch/2+20,x+800,y+pitch/2+20+(i%2?3:-3),{strokeWidth:1.8,stroke:"#bbb"});}));
text('key concepts: high-level overview',1000,115,80);
text('chapter 1',1000,190,40,'middle',GREY);
glossary([[130,[['analytics stack','collect, process, present'],['source','where data is born: apps, tools, sheets'],['read replica','a read-only copy for reports']]],[1090,[['nosql database','documents, not tables: copy to sql'],['data warehouse','one central place for analysis'],['BI tool','turns tables into charts and answers']]]],380,190,'analytics stack',560);
signature();
