// size: 1500x2000
// out: comics/spark/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,105,44,'middle',GREY);
cCaption('what an learned',210,{size:90});
rect(100,330,1300,800,{strokeWidth:3.2});
highlight(215,576,905,64);
['1  spark-submit sends a script to the cluster','2  executors x cores = tasks at once','3  only part of the memory is for work','4  let spark read less','5  cache what you use twice'].forEach((t,i)=>{
  const y=470+i*150;curve([[150,y-18],[170,y],[210,y-50]],{strokeWidth:4});text(t,240,y,48,'start');});
const gy=1880,s=0.62,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});cLabel('an',280,gy-200,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('it runs on the big log. now, can it run faster?',820,1280,{to:[345,head-6],size:48,maxW:710});
signature();
