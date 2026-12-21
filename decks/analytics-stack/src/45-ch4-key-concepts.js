// size: 2000x1125
// out: decks/analytics-stack/images/45-ch4-key-concepts.png
// Reader gets: the seven terms of chapter 4, with one definition per metric as the fix for metrics drift.
// glossary: cols = [[x,[[term,def],...]],...]; each entry = bullet, term (ink 48), definition (grey 38), rough separator
const glossary=(cols,y0,pitch,hl,hlW)=>cols.forEach(([x,items])=>items.forEach(([t,d],i)=>{const y=y0+i*pitch;
  if(t===hl)highlight(x-14,y-50,hlW,72);
  ell(x-34,y-14,14,14,{fill:INK,fillStyle:"solid",strokeWidth:1.5});
  text(t,x,y,48,"start");text(d,x,y+54,38,"start",GREY);
  if(i<items.length-1)line(x-50,y+pitch/2+20,x+800,y+pitch/2+20+(i%2?3:-3),{strokeWidth:1.8,stroke:"#bbb"});}));
text('key concepts: using data',1000,115,80);
text('chapter 4',1000,190,40,'middle',GREY);
glossary([[130,[['OLAP cube','a pre-built summary for fast slicing'],['metrics drift','same metric, different numbers'],['one definition per metric','define it once, share it everywhere'],['self-service','people answer their own questions']]],[1090,[['arc of adoption','ad-hoc, dashboards, self-service'],['maturity','reporting, insights, predictions'],['ideas outlast tools','tools change, concepts stay']]]],330,195,'one definition per metric',700);
signature();
