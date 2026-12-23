// size: 1500x2000
// out: comics/docker/images/2-09-run-or-cmd.png
// kit: tools/comic-kit.js
// Reader gets: RUN happens once while the image is built, and CMD happens every time a container starts.
cCaption('the table report needs a package. an puts the install into the recipe.',130,{size:60,maxW:1200});
frame(60,270,1010,500,'editor','Dockerfile');
highlight(92,556,910,54);
lines(['FROM python:3.13.18-slim-bookworm','WORKDIR /app','COPY requirements.txt .','RUN pip install --no-cache-dir -r requirements.txt','COPY report.py bookings.csv ./','CMD ["python", "report.py"]'],100,408,40,62,'start');
rect(1110,380,350,180,{strokeWidth:2.6}); text('requirements.txt',1285,445,38); line(1140,465,1430,465,{stroke:GREY,strokeWidth:2}); text('tabulate==0.10.0',1285,525,38);
arrow([[88,586],[40,640],[30,780],[110,880]]);
arrow([[640,714],[880,745],[1010,870]]);
text('build, once',300,930,46);
line(215,1060,305,990,{strokeWidth:7}); line(278,955,338,1032,{strokeWidth:30});
text('RUN pip install ...',300,1120,40);
text('start, every time',1050,930,46);
[640,915,1190].forEach(x=>{rect(x,970,250,170);text('CMD python',x+125,1045,38);text('report.py',x+125,1100,38);});
arrow([[80,1185],[700,1190],[1440,1185]],{stroke:GREY}); line(590,900,590,1215,{stroke:GREY,strokeWidth:2});
const gy=1885,s=0.6,head=gy-790*s;
person(300,gy,{s,mood:'happy',pose:'think',look:1});
cBubble('install at build time. print at start time.',920,1470,{to:[365,head+40],size:52,maxW:520});
cLabel('an',245,1700,{side:'left'});
signature();
