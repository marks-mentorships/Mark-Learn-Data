// size: 2000x1125
// out: decks/analytics-stack/images/04-start-here.png
// Reader gets: the book is for SQL-literate analysts, engineers and data people new to the cloud era, not for non-technical leaders or large-scale engineers, and its goal is just enough to stop feeling lost.
text('start here: who this book is for',1000,115,80);
person(170,1030,{s:0.68,pose:'think',mood:'unsure',look:1});
const cols=[
  [380,'for',[ 'analyst who knows SQL','engineer starting fresh','data pro, cloud era'],INK],
  [900,'not for',['non-technical leaders','CEO with no tech help','large-scale engineers'],GREY],
  [1420,'not covered',['hiring a data team','which metrics to track','SQL and Python details'],GREY]];
highlight(520,240,180,95);
cols.forEach(([x,h,items,c])=>{
  rect(x-20,220,500,560,{strokeWidth:2.8});
  text(h,x+230,305,68);
  line(x+20,335,x+440,332,{strokeWidth:2.2});
  items.forEach((s,i)=>{const y=430+i*130;ell(x+10,y-12,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(s,x+35,y,38,'start',c);});
});
text('goal: just enough to stop feeling lost',1170,935,60);
curve([[640,965],[900,985],[1160,965],[1480,980],[1740,962]],{stroke:BLUE,strokeWidth:3});
signature();
