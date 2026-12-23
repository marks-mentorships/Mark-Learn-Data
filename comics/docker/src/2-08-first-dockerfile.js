// size: 1500x2000
// out: comics/docker/images/2-08-first-dockerfile.png
// kit: tools/comic-kit.js
// Reader gets: a Dockerfile is a recipe: a base image, your files and a start command, and docker build turns it into an image.
cCaption('until now an ran other people\u2019s images. today an writes one.',120,{size:60,maxW:1200});
frame(60,260,880,370,'editor','Dockerfile');
lines(['FROM python:3.13.18-slim-bookworm','WORKDIR /app','COPY report.py bookings.csv ./','CMD ["python", "report.py"]'],100,400,40,68,'start');
['start from this image','work in this folder','put my files in','what to run at start'].forEach((s,i)=>{const y=400+i*68;line(955,y-12,1000,y-12,{stroke:GREY,strokeWidth:2.2});text(s,1020,y,38,'start',GREY);});
frame(60,680,1380,440,'terminal');
highlight(100,777,742,54);
lines(['$ docker build -t homestay-report .','$ docker run --rm homestay-report','city,bookings,nights,revenue_vnd','Da Lat,58,212,104050000','...'],110,815,44,66,'start');
ell(836,806,44,50,{stroke:BLUE,strokeWidth:3.5,roughness:1});
text('the folder to build from',930,815,40,'start',GREY); line(866,803,915,803,{stroke:GREY,strokeWidth:2.2});
text('the first report. no packages yet.',1400,1079,38,'end',GREY);
const gy=1885,s=0.45,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1}); person(1170,gy,{s,mood:'happy',look:-1});
cBubble('the script, the data and python. all in the box.',370,1285,{to:[330,head-4],size:46,maxW:460});
cBubble('now it runs on my laptop too.',1125,1285,{to:[1170,head-4],size:46,maxW:420});
cLabel('an',370,1740); cLabel('tuan',1130,1740,{side:'left'});
signature();
