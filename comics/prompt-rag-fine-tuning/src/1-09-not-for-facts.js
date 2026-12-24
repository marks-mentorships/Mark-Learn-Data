// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-09-not-for-facts.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: when a rule changes, RAG needs one changed page, but a fine-tuned model must train again, so fine-tuning is a bad place for facts.
cCaption('so can school teach it the rules too?\nwhat if a rule changes on monday?',130,{size:64});
rect(210,300,260,230,{strokeWidth:3.4});line(210,362,470,362,{strokeWidth:3});[270,340,410].forEach(x=>line(x,282,x,318,{strokeWidth:4}));text('monday',340,470,56);
text('Lake View Studio:',560,360,46,'start',GREY);
text('no pets',560,430,54,'start');line(552,416,750,408,{strokeWidth:4});
highlight(548,458,500,74);text('small dogs are fine',560,513,54,'start');
line(750,620,750,1440,{strokeWidth:2.4,stroke:GREY});
text('the rule is in the library',385,660,48);text('the rule is in the model',1115,660,48);
// left: one page changes
const g=kShelf(100,720,560,290,2,11,[[1,5]]);
arrow([[g[0][0],1140],[g[0][0]+4,1080],[g[0][0],g[0][1]+30]],{strokeWidth:3.6});
kNote(140,1150,490,100,[]);text('small dogs are fine',350,1214,42);
text('change one page',385,1320,46);
// right: back to school
kBot(1290,1010,0.85,{cap:1});
[['new examples',760],['train again',890],['test again',1020]].forEach(([l,y],i)=>{rect(795,y-52,320,82,{strokeWidth:3});text(l,955,y+4,42);if(i<2)arrow([[955,y+36],[956,y+52],[955,y+72]],{strokeWidth:3});});
text('it learns new facts slowly',1115,1160,42,'middle',GREY);text('and cannot show the source',1115,1216,42,'middle',GREY);
text('back to school',1115,1320,46);
text('often minutes',385,1415,66);text('often hours, or days',1115,1415,66);
const gy=1880,s=0.52;
person(1230,gy,{s,look:-1,mood:'happy'});cLabel('linh',1275,gy-70);
cBubble('our rules change often. so they stay in the library.',690,1650,{to:[1182,gy-655*s],size:48,maxW:560});
signature();
