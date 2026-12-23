// size: 1500x2000
// out: comics/cicd/images/1-06-format-and-rules.png
// kit: tools/comic-kit.js
// Reader gets: the formatter settles the layout, and the rules live in a file in the repo, so everybody gets the same answer.
cCaption('an and tuan stop arguing about spaces. the rules move into the repo.',100,{size:60,maxW:1200});
const a=frame(60,250,840,200,'editor','stays/messy.py');
lines(['def total(prices):','    return sum( prices )/len(prices)'],100,a+55,38,52);
arrow([[300,465],[310,510],[300,565]]);text('ruff format',350,528,42,'start');
const b=frame(60,580,840,200,'editor','stays/messy.py');
lines(['def total(prices):','    return sum(prices) / len(prices)'],100,b+55,38,52);
['ruff format --check','only reports.','that is the one for CI'].forEach((l,i)=>text(l,1190,440+i*62,40,'middle',GREY));
const p=frame(60,850,880,420,'editor','pyproject.toml');
highlight(92,p+282,515,56);
lines(['[tool.ruff]','line-length = 88','target-version = "py312"','','[tool.ruff.lint]','select = ["E", "F", "I", "B", "UP"]'],100,p+62,38,52);
['an\u2019s laptop','tuan\u2019s laptop','CI'].forEach((n,i)=>{const y=890+i*140;line(940,1070,1075,y+50,{strokeWidth:2});rect(1075,y,360,100,{strokeWidth:3});text(n,1255,y+65,44);});
const gy=1895,s=0.5,head=gy-790*s;
person(130,gy,{s,mood:'neutral',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cBubble('i liked my spaces.',390,1400,{to:[145,head],size:44,maxW:400});
cBubble('nobody has to like it. it is the same for everyone.',980,1475,{to:[1355,head+15],size:44,maxW:500});
cLabel('tuan',130+70*s,gy-230*s);
cLabel('an',1370-70*s,gy-230*s,{side:'left'});
signature();
