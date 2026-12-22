// size: 1500x2000
// out: comics/airflow/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: The five ideas of chapter 1 in one place.
text('chapter 1',W/2,105,46,'middle',GREY);
cCaption('what an learned',220,{size:90});
rect(90,330,1320,820,{strokeWidth:3});
highlight(180,557,785,70);
['cron knows the time, not the order','a dag is tasks plus dependencies','@dag and @task turn functions into a pipeline','>> sets the order, a list runs side by side','slow code goes inside tasks'].forEach((s,i)=>{
  const y=450+i*155;ell(150,y-16,16,16,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,195,y,50,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(420,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('next: real systems, and real dates.',930,1390,{to:[450,head],size:50,maxW:460});
cLabel('an',420-70*s,gy-380*s,{side:'left'});
signature();
