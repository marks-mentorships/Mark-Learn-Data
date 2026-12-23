// size: 1500x2000
// out: comics/dashboards/images/4-09-five-questions.png
// kit: tools/comic-kit.js
// Reader gets: judge a BI tool with five questions about your team, and start by judging the app you have.
cCaption('linh saw a shiny demo. should we buy a tool? an checks our own app first.',150,{size:62,maxW:1250});
highlight(70,945,1360,72);
rect(50,340,1400,860);rect(600,305,300,75,{fill:'#fff',fillStyle:'solid'});ell(750,342,30,30);
text('question',90,460,42,'start',GREY);text('our streamlit app',640,460,42,'start',GREY);line(50,500,1450,500,{strokeWidth:2.4});line(600,400,600,1200,{strokeWidth:1.4,stroke:GREY});
[['speaks SQL?','yes, you can read every query'],['where does the data live?','in our database, asked in place'],['who can run it?','someone who writes python'],['a modeling layer?','none of its own'],['ETL or ELT?','fits ELT']].forEach(([q,a],i)=>{const y=590+i*130;text(q,90,y+10,40,'start');text(a,640,y+10,42,'start');if(i<4)line(70,y+65,1430,y+65,{strokeWidth:1.2,stroke:GREY});});
text('modeling layer = a place where a metric',W/2,1265,40,'middle',GREY);text('is defined once for every chart',W/2,1320,40,'middle',GREY);
const gy=1890,s=0.6,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
person(1320,gy,{s,mood:'neutral',look:-1});
cBubble('the demo looked so good.',580,1480,{to:[200,head],size:48,maxW:450});
cBubble('demos always do. ask these five instead.',840,1770,{to:[1290,head+10],size:48,maxW:480});
text('linh',170,1950,44);cLabel('an',1270,1780,{side:'left'});
signature();
