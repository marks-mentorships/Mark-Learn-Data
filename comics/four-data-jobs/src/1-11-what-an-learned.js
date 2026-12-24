// size: 1500x2000
// out: comics/four-data-jobs/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: the data engineer brings the data in, the analytics engineer makes it trustworthy, the analyst answers questions, the data scientist predicts, and in a small company one person does several of these.
text('what an learned',W/2,210,100);
[['one booking, four jobs: bring it in,','clean it, explain it, predict with it.'],['the SQL is the same.','the worries are not.'],['titles change from company to company.','read the tasks.']].forEach((l,i)=>{const y=370+i*200;
  ell(150,y+12,100,100,{strokeWidth:3.4});text(String(i+1),150,y+32,56);lines(l,250,y,56,74);});
rect(480,960,960,820,{strokeWidth:3.6});
highlight(522,1005,362,76);text('in one breath:',540,1060,52,'start');
lines(['the data engineer brings the data in,','the analytics engineer turns it into','tables people can trust, the analyst','answers questions with them, the data','scientist says what will probably','come next, and in a small company','one person does several of these.'],535,1175,49,84);
const gy=1850,s=0.8;
person(230,gy,{s,mood:'happy',look:1});cLabel('an',285,gy-90);
signature();
