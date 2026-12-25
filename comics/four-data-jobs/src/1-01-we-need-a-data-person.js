// size: 1500x2000
// out: comics/four-data-jobs/images/1-01-we-need-a-data-person.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: one ad for a "data person" often asks for four jobs: data engineer, analytics engineer, data analyst and data scientist.
cCaption('linh wants to hire one data person.\nthis is the job ad.',140,{size:64});
rect(70,340,880,900,{strokeWidth:3.6});
highlight(102,372,626,86);
text('we need a data person',115,436,56,'start');line(110,482,910,482,{strokeWidth:2.4});
const tasks=[['bring in the data of all our','apps, every night'],['turn it into clean tables','that we can trust'],['make charts and answer','our questions'],['use old data to guess who will','book again (machine learning)']];
tasks.forEach((t,i)=>{ell(135,562+i*150,16,16,{fill:INK,fillStyle:'solid'});lines(t,170,558+i*150,46,58,'start');});
text('you know SQL and python',115,1190,46,'start');
line(965,1177,1025,1177,{strokeWidth:2.6,stroke:GREY});lines(['two languages','to work with data'],1045,1172,40,48,'start',GREY);
line(110,1130,910,1130,{strokeWidth:2.4});
const jobs=[['data','engineer'],['analytics','engineer'],['data','analyst'],['data','scientist']];
jobs.forEach((j,i)=>{const y=575+i*150;arrow([[880,y],[940,y-8],[1000,y]],{strokeWidth:3});ell(1070,y,84,84,{strokeWidth:3.4});text(String(i+1),1070,y+18,54);lines(j,1140,y-10,50,58);});
const gy=1880,s=0.66,head=gy-790*s;
person(190,gy,{s,mood:'happy',look:1});person(1290,gy,{s,mood:'unsure',look:-1});
cBubble('one person, please.',540,1415,{to:[232,head+40],size:50,maxW:330});
cBubble('that is four jobs.',905,1620,{to:[1240,head+60],size:50,maxW:300});
cLabel('linh, founder',235,1735);cLabel('an, data analyst',1245,1835,{side:'left'});
text('a made-up job ad',60,1950,40,'start',GREY);
signature();
