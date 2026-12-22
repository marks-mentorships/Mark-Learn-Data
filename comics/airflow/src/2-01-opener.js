// size: 1500x2000
// out: comics/airflow/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: Chapter 2 connects the dag to outside systems and gives each run the right date.
const y0=cChapter('chapter 2','real systems,\nright dates','connections, operators, and what "daily" means');
const by=y0+330;
// plug on a cable
curve([[40,by+200],[90,by+130],[60,by+40],[130,by]],{strokeWidth:5});
rect(130,by-55,100,110); line(230,by-25,290,by-25,{strokeWidth:7}); line(230,by+25,290,by+25,{strokeWidth:7});
['extract','transform','load'].forEach((n,i)=>{const x=335+i*270;rect(x,by-55,210,110);text(n,x+105,by+13,38);
  if(i<2)arrow([[x+214,by],[x+240,by-4],[x+266,by]],{strokeWidth:3});});
// calendar page
rect(1160,by-130,250,260); line(1160,by-60,1410,by-60);
[1220,1350].forEach(x=>line(x,by-155,x,by-105,{strokeWidth:6}));
text('apr 5',1285,by+55,82);
const gy=1820,s=0.66;
person(750,gy,{s,pose:'wave',mood:'happy'});
cLabel('an',810,gy-230);
signature();
