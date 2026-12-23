// size: 1500x2000
// out: comics/python/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you write these scripts yourself.
text('the end',750,250,130);text('reading code is not enough. write it.',750,370,56);
const y0=frame(300,450,900,300,'terminal');
['$ cd ~/learn_python','$ source .venv/bin/activate','$ python-learn'].forEach((l,i)=>text(l,350,y0+70+i*65,46,'start'));
highlight(222,908,1056,66);
text('the course: python for data',750,860,50);text('https://marklearndata.com/courses/#python',750,955,50);
text('9 stages, 37 exercises, mac and windows (WSL).',750,1045,44,'middle',GREY);
const gy=1720,s=0.5;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=190+i*280;person(x,gy,{s,mood:'happy',pose:n==='an'?'wave':'rest'});text(n,x,gy+75,50);});
signature();
