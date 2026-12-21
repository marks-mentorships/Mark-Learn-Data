// size: 2000x1125
// out: decks/analytics-stack/images/27-kimball-steps.png
// Reader gets: kimball's four steps, answered for a retail store: process, grain, dimensions, facts, with the grain as the key choice.
text('kimball\u2019s four steps',1000,115,80);
const ys=[290,490,690,890];
highlight(90,ys[1]-62,1420,112);
const steps=['pick the business process','declare the grain','pick the dimensions','pick the facts'];
const ans=[['retail sales at the till'],['one row per line item'],['date, product, store, promotion'],['quantity, sales amount,','cost, gross profit']];
steps.forEach((s,i)=>{const y=ys[i];
  ell(140,y-18,86,86,{strokeWidth:3});text(String(i+1),140,y,52);
  text(s,210,y,50,'start');
  arrow([[850,y-14],[885,y-20],[925,y-14]],{strokeWidth:2.8});
  ans[i].forEach((a,k)=>text(a,940,y+k*56,50,'start'));});
// receipt doodle next to step 2
rect(1600,380,290,225,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});
[['toothpaste','5'],['apples','10'],['milk','15']].forEach((r,i)=>{text(r[0],1620,437+i*50,38,'start');text(r[1],1870,437+i*50,38,'end');});
line(1620,553,1870,553,{strokeWidth:2});
text('total',1620,590,38,'start');text('30',1870,590,38,'end');
text('grain = the decision that matters most',60,1060,42,'start',GREY);
signature();
