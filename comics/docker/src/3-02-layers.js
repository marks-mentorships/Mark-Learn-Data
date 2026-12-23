// size: 1500x2000
// out: comics/docker/images/3-02-layers.png
// kit: tools/comic-kit.js
// Reader gets: an image is a stack of layers, and Docker reuses a layer when the step and its files are the same as before.
cCaption('an image is a stack. each step of the recipe puts a layer on top.',140,{size:62,maxW:1300});
['COPY report.py bookings.csv','RUN pip install','COPY requirements.txt','FROM python:3.13.18-slim-bookworm'].forEach((s,i)=>{
  const y=300+i*108;rect(90,y,800,92,{fill:'#fff',fillStyle:'solid'});text(s,490,y+60,38);});
lines(['WORKDIR and CMD','are steps too.','they add almost','nothing.'],950,420,42,58,'start',GREY);
const y=frame(100,750,1300,440,'terminal','second build, nothing changed');
text('$ docker build -t homestay-table .',140,y+65,38,'start');
highlight(182,918,172,52);
const rows=['=> CACHED [2/5] WORKDIR /app','=> CACHED [3/5] COPY requirements.txt .','=> CACHED [4/5] RUN pip install ...','=> CACHED [5/5] COPY report.py bookings.csv ./']
  .map((s,i)=>text(s,140,y+135+i*65,38,'start'));

const gy=1900,s=0.42,head=gy-790*s;
person(220,gy,{s,pose:'rest',mood:'happy',look:1});
person(1280,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('it did nothing. and that was fast.',455,1330,{to:[250,head],size:46,maxW:520});
cBubble('cached means: i already have that layer.',1045,1348,{to:[1250,head],size:46,maxW:520});
cLabel('an',220+60*s,gy-380*s);
cLabel('tuan',1280-60*s,gy-380*s,{side:'left'});
signature();
