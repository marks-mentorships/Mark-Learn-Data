// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-02-mask.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: a mask covers a part of the value when somebody reads it. The table keeps the full number, and a rule (a masking policy) decides who sees how much.
cCaption('first idea: a mask. most people\nsee only a part of the number.',130,{size:62});
cyl(60,370,480,560,{curveFitting:1,roughness:1});text('users',300,560,48);hmCard(300,680,410);text('the full number',300,810,42);text('a made-up number',300,865,40,'middle',GREY);
arrow([[550,660],[590,658],[630,660]],{strokeWidth:3.2});
rect(634,555,204,210,{strokeWidth:3.4});lines(['the rule:','who is','asking?'],736,620,40,56,'middle');
arrow([[848,600],[885,550],[925,500]],{strokeWidth:3.2});arrow([[848,720],[885,770],[925,815]],{strokeWidth:3.2});
text('a few people',1185,385,46);hmCard(1185,480,420);
highlight(1010,690,350,60);text('everyone else',1185,738,46);hmCard(1185,850,500,{tape:true});
const gy=1880,s=0.6,head=gy-790*s;
person(220,gy,{s,look:1,mood:'happy'});person(1240,gy,{s,look:-1,mood:'unsure',pose:'think'});
cBubble('i ask a caller for\nthe last three digits.\ni do not need the rest.',560,1140,{to:[232,head-6],size:48,maxW:600});
cBubble('many numbers\nend in 789. i cannot\nmatch on that.',725,1590,{to:[1175,head+70],size:48,maxW:600});
text('bao, sales',220,gy+60,44);cLabel('an',1240+75*s,gy-200*s);
signature();
