// size: 1500x2000
// out: comics/docker/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
highlight(755,714,520,66);
['-p my port : the box\u2019s port, on 127.0.0.1','-e gives settings, --user says who i am','a new box starts empty, a named volume stays','RUN is for the build, CMD is for the start','ENTRYPOINT is fixed, CMD is the default']
  .forEach((a,i)=>{const y=440+i*160;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(a,170,y,50,'start');});
const gy=1880,s=0.65,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('i build ten times a day now. what does docker do each time?',900,1420,{to:[350,head+10],size:46,maxW:500,think:true});
cLabel('an',250,1700,{side:'left'});
signature();
