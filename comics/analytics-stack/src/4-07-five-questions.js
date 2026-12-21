// size: 1500x2000
// out: comics/analytics-stack/images/4-07-five-questions.png
// kit: tools/comic-kit.js
// Reader gets: five questions to hold up to any BI tool, and the modeling layer (define logic once) matters most.
cCaption('linh asks which BI tool to buy. an brings five questions instead.',170,{size:64});
// the list
rect(130,330,1240,620);
text('five questions for any BI tool',750,410,54);
highlight(160,725,840,70);
['1. does it speak SQL?','2. where does the data live?','3. who does the work?','4. does it have a modeling layer?','5. built for ETL or ELT?']
  .forEach((q,i)=>text(q,190,510+i*95,48,'start'));
// hold the list up to the tool
arrow([[750,965],[770,1200],[750,1500]],{stroke:BLUE,strokeWidth:3.4});
rect(620,1520,260,200);text('?',750,1660,110);
text('any BI tool',750,1790,46);
const gy=1880,s=0.6,head=gy-790*s;
person(300,gy,{s,pose:'think',mood:'unsure',look:1});
person(1180,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('which BI tool should we buy?',400,1150,{to:[310,head],size:44,maxW:340});
cBubble('number 4 matters most: logic defined once.',1090,1150,{to:[1170,head],size:44,maxW:400});
cLabel('linh',240,gy-190,{side:'left'});cLabel('an',1240,gy-190);
signature();
