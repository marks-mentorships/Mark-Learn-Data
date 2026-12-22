// size: 1500x2000
// out: comics/ai-agents/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about using a ready-made agent, because one analyst can't keep up with the questions.
cChapter('chapter 1','working with agents','everyone has a question, and there is only one analyst.');
person(430,1760,{s:0.55,pose:'rest',mood:'unsure',look:1});
const solid={fill:'#fff',fillStyle:'solid'};
rect(230,1560,1040,45,solid);rect(270,1605,960,240,solid);
const papers=['linh: is it growing?','hoa: which city?','bao: top 10 listings?'];
for(let i=0;i<7;i++){const x=690+i*i*4+(i%2)*16,y=1480-i*80;rect(x,y,470,76,{...solid,strokeWidth:2.8});
  if(i>=4)text(papers[6-i],x+235,y+52,42);else line(x+50,y+40,x+360,y+40,{strokeWidth:2,stroke:GREY});}
text('an',330,1330,52);
signature();
