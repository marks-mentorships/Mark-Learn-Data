// size: 1500x2000
// out: comics/docker/images/3-05-two-stages.png
// kit: tools/comic-kit.js
// Reader gets: a multi-stage build does the heavy work in one stage and copies only the result into the image you ship.
cCaption('the raw file is big. the answer is small. an ships only the answer.',140,{size:62,maxW:1300});
text('stage 1: build',405,370,48);text('stage 2: the image',1165,370,48);
rect(80,400,650,480);rect(940,400,450,480);
text('FROM ... AS build',405,470,40);
rect(130,510,300,320);text('raw.csv',280,590,46);
[640,680,720].forEach(y=>line(165,y,395,y,{stroke:GREY,strokeWidth:2}));text('7.5 MB',280,795,46);
const paper=x=>{rect(x,600,240,170,{fill:'#fff',fillStyle:'solid'});text('summary.csv',x+120,655,38);
  [690,720].forEach(y=>line(x+35,y,x+205,y,{stroke:GREY,strokeWidth:2}));};
paper(460);paper(1045);
arrow([[580,770],[620,890],[750,935],[950,935],[1130,880],[1165,778]],{stroke:BLUE,strokeWidth:4});
text('stays behind',280,935,44,'middle',GREY);
highlight(455,976,790,62);
text('COPY --from=build /app/summary.csv .',850,1022,42);
const t=frame(130,1080,1240,450,'terminal');
lines(['$ docker run --rm homestay-views','city,views','Da Lat,100159','Da Nang,99560','Hanoi,100126','Hoi An,100155'],180,t+60,40,58);
const gy=1905,s=0.44,head=gy-790*s;
person(260,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('every server downloads this. so it should be small.',850,1735,{to:[320,head+50],size:46,maxW:600});
cLabel('an',260-60*s,gy-380*s,{side:'left'});
signature();
