// size: 1500x2000
// out: comics/git-github/images/4-10-protected-main.png
// kit: tools/comic-kit.js
// Reader gets: rules on main can require a pull request, an approval and a passing check, so a red check blocks the merge.
cCaption('a week later an forgets to update the total. main does not let her in.',140,{size:60});
// road and gate
line(590,290,540,390);line(910,290,960,390);text('main',750,365,52);
line(150,400,150,750,{strokeWidth:5});line(1350,400,1350,750,{strokeWidth:5});
line(150,420,1350,420,{strokeWidth:4});line(150,730,1350,730,{strokeWidth:4});
rect(440,420,620,310,{fill:'#fff',fillStyle:'solid'});
text('protect-main',750,475,50);
highlight(545,602,410,56);
['pull request required','1 approval','check must pass','no force push'].forEach((l,i)=>text(l,750,535+i*55,42));
[[775,'c5b6713',['bad: cities add up to 600, total says 577'],false],[970,'f7c29ce \u201cFix the total\u201d',['ok: 600 = 600'],true]].forEach(([y,h,m,ok])=>{
  rect(250,y,1000,170);text('#31 Add hagiang target',370,y+55,44,'start');text(h,370,y+102,38,'start',GREY);text(m[0],370,y+148,38,'start');
  if(ok){curve([[280,y+80],[300,y+95],[310,y+110]],{strokeWidth:5});curve([[310,y+110],[330,y+70],[355,y+45]],{strokeWidth:5});}
  else{line(285,y+55,345,y+115,{strokeWidth:5});line(345,y+55,285,y+115,{strokeWidth:5});}});
const gy=1840,s=0.44,head=gy-790*s;
person(260,gy,{s,mood:'happy',look:1});person(1200,gy,{s,mood:'happy',look:-1});
cBubble('blocked. and for once, i\u2019m glad.',400,1285,{to:[265,head-6],size:44,maxW:560});
cBubble('fix the total, push, and i\u2019ll approve.',1100,1285,{to:[1195,head-6],size:44,maxW:560});
cLabel('an',200,1720,{side:'left'});cLabel('tuan',1260,1720);
text('private repos need a paid plan for these rules. public repos get them free.',W/2,1888,38,'middle',GREY);
signature();
