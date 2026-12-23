// size: 1500x2000
// out: comics/dashboards/images/4-02-silent-failures.png
// kit: tools/comic-kit.js
// Reader gets: the worst dashboard failure is silent: the page loads, nothing complains, and the number is wrong.
cCaption('a crash is easy to notice. a wrong number says nothing.',150,{size:64,maxW:1200});
[[60,330,'a join fans out','too high'],[770,330,'a load never ran','a day is missing'],[60,790,'a definition changed in one place','two numbers disagree'],[770,790,'an edge date is dropped','the last day is gone']].forEach(([x,y,t,n])=>{
  rect(x,y,670,420,{strokeWidth:3});text(t,x+335,y+70,40);text(n,x+335,y+385,42,'middle',GREY);});
rect(130,500,150,100);arrow([[300,550],[380,550],[460,550]]);rect(490,450,150,90);rect(505,570,150,90);
[0,1,2,3,4].forEach(i=>{rect(850+i*102,480,102,120,{strokeWidth:2.4});if(i!==2){text(String(i+1),901+i*102,555,46);}});
[[130,'paid'],[450,'paid +'],].forEach(([x,t],i)=>{rect(x,890,210,220);text(t,x+105,960,40);if(i)text('pending',x+105,1010,40);line(x+40,1050,x+170,1050,{strokeWidth:2});line(x+40,1080,x+140,1080,{strokeWidth:2});});
text('\u2260',395,1025,70);
text('day < end',1105,980,56);text('should be  day <= end',1105,1070,40,'middle',GREY);
highlight(455,1262,590,88);
text('error messages: 0',W/2,1326,66);
const gy=1890,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1});
person(1330,gy,{s,mood:'unsure',look:-1});
cBubble('sql did exactly what i wrote.',880,1490,{to:[1300,head],size:48,maxW:460});
cBubble('that is the scary part.',580,1730,{to:[215,head+20],size:48,maxW:460});
text('tuan',170,1950,44);cLabel('an',1280,1740,{side:'left'});
signature();
