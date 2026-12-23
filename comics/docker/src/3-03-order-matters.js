// size: 1500x2000
// out: comics/docker/images/3-03-order-matters.png
// kit: tools/comic-kit.js
// Reader gets: the first changed step makes every step below it run again, so put what changes rarely at the top and your code at the bottom.
cCaption('an edits one line of report.py. which steps run again?',150,{size:64,maxW:1200});
const box=(x,y,w,s)=>{rect(x,y,w,88);return text(s,x+w/2,y+57,38);};
text('code first',325,400,52);text('packages first',1000,400,52);
['FROM ...','WORKDIR /app','COPY . .','RUN pip install ...'].forEach((s,i)=>box(150,440+i*125,350,s));
line(130,671,520,671,{strokeWidth:4});
[2,3].forEach(i=>text('again',520,498+i*125,40,'start'));
highlight(676,930,628,108);
['FROM ...','WORKDIR /app','COPY requirements.txt .','RUN pip install ...','COPY report.py bookings.csv ./'].forEach((s,i)=>{
  box(690,440+i*125,600,s);text(i<4?'cached':'again',1320,498+i*125,40,'start',i<4?GREY:INK);});
arrow([[72,400],[68,660],[72,920]],{stroke:GREY});
text('changes rarely',40,322,38,'start',GREY);
text('changes every day',40,975,38,'start',GREY);
const gy=1880,s=0.58,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'happy',look:1});
person(1170,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('so the slow step goes above my code.',430,1185,{to:[340,head],size:46,maxW:480});
cBubble('one change rebuilds everything below it.',1070,1185,{to:[1160,head],size:46,maxW:480});
cLabel('an',330-60*s,gy-380*s,{side:'left'});
cLabel('tuan',1170+60*s,gy-380*s);
signature();
