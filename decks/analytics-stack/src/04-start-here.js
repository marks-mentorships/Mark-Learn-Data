// size: 2000x1125
// out: decks/analytics-stack/images/04-start-here.png
// Reader gets: this talk is for people who want to get into data; they leave with the map from app to dashboard, not a tool pick or code syntax.
text('start here: who this talk is for',1000,115,80);
person(170,1030,{s:0.68,pose:'think',mood:'unsure',look:1});
const cols=[
  [380,'for you',['you want a data job','switching careers','new analyst or dev'],INK],
  [900,'you\'ll learn',['app to dashboard','the jargon, decoded','how the pieces fit'],INK],
  [1420,'not today',['which tool to buy','SQL or Python syntax','stats and ML'],GREY]];
highlight(480,240,260,95);
cols.forEach(([x,h,items,c])=>{
  rect(x-20,220,500,560,{strokeWidth:2.8});
  text(h,x+230,305,68);
  line(x+20,335,x+440,332,{strokeWidth:2.2});
  items.forEach((s,i)=>{const y=430+i*130;ell(x+10,y-12,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(s,x+35,y,38,'start',c);});
});
text('goal: just enough to stop feeling lost',1170,935,60);
curve([[640,965],[900,985],[1160,965],[1480,980],[1740,962]],{stroke:BLUE,strokeWidth:3});
signature();
