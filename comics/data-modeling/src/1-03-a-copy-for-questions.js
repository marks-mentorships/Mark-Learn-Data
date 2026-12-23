// size: 1500x2000
// out: comics/data-modeling/images/1-03-a-copy-for-questions.png
// kit: tools/comic-kit.js
// Reader gets: a dimensional model is a second copy of the app’s data, arranged so that questions are short to write and hard to get wrong.
cCaption('so an builds a second copy, made for questions.',160,{size:66,maxW:1100});
cyl(40,570,230,330);text('app',155,730,42);text('database',155,785,42);
arrow([[280,740],[310,736],[345,740]]);
rect(350,650,220,180);text('copy the',460,730,42);text('tables',460,785,42);
arrow([[578,740],[610,736],[645,740]]);
rect(650,430,500,650,{strokeWidth:3.6});
highlight(775,457,250,72);text('the model',900,510,54);
rect(685,570,430,200,{strokeWidth:2.6});text('facts:',900,650,44);text('what happened',900,710,44);
rect(685,810,430,230,{strokeWidth:2.6});text('dimensions:',900,875,44);text('who, what,',900,935,44);text('where, when',900,995,44);
arrow([[1158,740],[1185,736],[1215,740]]);
frame(1220,620,250,240,'browser');text('reports',1345,800,46);
rect(720,1110,360,90,{strokeWidth:2.6});text('SQL, in duckdb',900,1170,44);
text('duckdb: a small database that runs on your own computer',750,1270,40,'middle',GREY);
const gy=1880,s=0.6,head=gy-790*s;
person(180,gy,{s,mood:'neutral',look:1});
person(1290,gy,{s,mood:'happy',look:-1});
cBubble('you leave my app tables alone?',570,1430,{to:[210,head-8],size:46,maxW:400});
cBubble('i only read a copy. the app keeps its own tables.',880,1690,{to:[1220,head+70],size:46,maxW:460});
cLabel('tuan',180+75*s,gy-200*s);cLabel('an',1290+75*s,gy-200*s);
signature();
