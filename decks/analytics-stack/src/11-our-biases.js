// size: 2000x1125
// out: decks/analytics-stack/images/11-our-biases.png
// Reader gets: the book's six biases for a good analytics stack: ELT, cloud warehouse, MPP databases, data modeling, SQL, and workflow over pretty charts.
text('our biases of a good analytics stack',1000,115,80);
const cards=[['ELT','over ETL'],['cloud warehouse','over on-premise'],['MPP databases','over Hadoop-like'],['data modeling','is essential'],['SQL-based','over non-SQL'],['analytics workflow','over pretty charts']];
const CW=580,CH=330,gx=[100,710,1320],gy=[230,620];
highlight(gx[0]+40,gy[0]+105,CW-80,100);
cards.forEach(([a,b],i)=>{const x=gx[i%3],y=gy[Math.floor(i/3)];
  rect(x,y,CW,CH,{strokeWidth:3});
  text(String(i+1),x+40,y+60,42,'start',GREY);
  text(a,x+CW/2,y+175,i===5?52:58);
  text(b,x+CW/2,y+260,46,'middle',i===3?INK:GREY);});
signature();
