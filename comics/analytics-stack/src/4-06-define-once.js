// size: 1500x2000
// out: comics/analytics-stack/images/4-06-define-once.png
// kit: tools/comic-kit.js
// Reader gets: an defines revenue once in a shared place, and both dashboards read it, so they show the same 1.20M.
cCaption('so an puts the paid rule into revenue in the shared layer. both read it.',170,{size:64});
// one shared definition
highlight(400,410,700,170);
rect(380,330,740,270);
text('one shared definition',750,390,48);
text('revenue = sum(amount)',750,480,46);
text('where status = \u2019paid\u2019',750,550,46);
arrow([[520,610],[430,650],[360,700]]);arrow([[980,610],[1070,650],[1140,700]]);
[[80,'marketing'],[860,'sales']].forEach(([x,team])=>{
  frame(x,720,560,280,'browser');text(team,x+195,769,40,'start',GREY);
  text('revenue, march',x+30,850,44,'start',GREY);
  text('1.20M',x+30,960,90,'start');});
const gy=1860,s=0.6,head=gy-790*s;
person(260,gy,{s,pose:'wave',mood:'happy',look:1});
person(750,gy,{s,pose:'rest',mood:'happy'});
person(1240,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('one place to change it.',730,1150,{to:[750,head],size:44,maxW:300});
cBubble('so we both say 1.20M now.',1200,1170,{to:[1235,head],size:44,maxW:300});
cLabel('hoa',320,gy-190);cLabel('an',810,gy-190);cLabel('bao',1180,gy-190,{side:'left'});
signature();
