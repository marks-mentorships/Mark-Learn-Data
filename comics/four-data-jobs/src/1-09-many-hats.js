// size: 1500x2000
// out: comics/four-data-jobs/images/1-09-many-hats.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: in a small company one person has several of these jobs, and with more sources the work splits into roles. So read the tasks in a job ad, not the title.
cCaption('do we need four people?\nit depends on the size of the company.',140,{size:64});
text('a small company: 5 sources',60,370,52,'start');
[0,1,2,3,4].forEach(i=>rect(64+i*92,410,66,66,{strokeWidth:3}));
lines(['one or two people','can be enough.'],60,570,48,66);
lines(['tuan builds the app too.','before vy came,','an built the tables.'],60,745,48,66);
text('a source: a place data comes from',60,960,40,'start',GREY);
const hat2=(x,gy,s,a,w)=>a.forEach((t,i)=>fHat(x,gy-712*s-i*80,t,w));
const g1=960,s1=0.58;
[[870,'tuan',['pipelines','the app']],[1240,'an',['charts','tables']]].forEach(([x,n,h],i)=>{person(x,g1,{s:s1,mood:'happy',look:i?-1:1});hat2(x,g1,s1,h,220);text(n,x,g1+58,46);});
line(60,1075,1440,1075,{strokeWidth:2.6,stroke:GREY});
text('a big company: 50 sources',60,1175,52,'start');
for(let r=0;r<5;r++)for(let c=0;c<10;c++)rect(64+c*42,1215+r*44,30,30,{strokeWidth:2,roughness:0.9});
lines(['one or two people','are rarely enough.','the jobs split.'],60,1500,48,66);
const g2=1650,s2=0.5;
[[616,'tuan','pipelines'],[853,'vy','tables'],[1090,'an','charts'],[1326,'huy','guesses']].forEach(([x,n,h],i)=>{person(x,g2,{s:s2,mood:'happy',look:i<2?1:-1});hat2(x,g2,s2,[h],184);text(n,x,g2+56,46);});
highlight(150,1782,1200,84);
text('read the tasks in a job ad, not the title.',W/2,1845,58);
text('the same title can mean other tasks in another company.',60,1925,40,'start',GREY);
signature();
