// size: 1500x2000
// out: comics/ingestion/images/5-01-which-tool.png
// kit: tools/comic-kit.js
// Reader gets: tools trade control for less work, but with every one of them the same decisions about your data stay yours.
cCaption('the company wants more sources. linh asks which tool to buy.',130,{size:60,maxW:1100});
text('more control, more work',60,340,40,'start',GREY); text('less work, more cost',1440,340,40,'end',GREY);
arrow([[750,420],[1100,420],[1430,420]]); arrow([[750,420],[400,420],[70,420]]);
[['your own','script'],['a library','(dlt)'],['a platform','you host'],['a paid','service']].forEach((ls,i)=>{const x=210+i*360;
  ell(x,420,30,30,{fill:INK,fillStyle:'solid'});lines(ls,x,500,44,56,'middle');});
rect(470,620,560,480);
highlight(610,645,280,70);
text('still our job',750,698,54);
['the key','the cursor field','deleted rows','a new shape','the checks'].forEach((l,i)=>text(l,750,778+i*68,44));
const gy=1870,s=0.45,head=gy-790*s;
person(180,gy,{s,mood:'happy',look:1});
person(850,gy,{s,mood:'happy',look:-1});
person(1340,1815,{s:0.37,mood:'happy',look:-1});
cBubble('can we buy one and forget about it?',280,1275,{to:[185,head],size:44,maxW:360});
cBubble('we can buy the work. not the decisions.',750,1275,{to:[845,head],size:44,maxW:340});
cBubble('i gave the job to the right person.',1240,1270,{to:[1340,1815-790*0.37],size:44,maxW:300,think:true});
cLabel('linh',180+65*s,gy-380*s);
cLabel('an',850+65*s,gy-380*s);
text('tuan',1340,1868,40);
signature();
