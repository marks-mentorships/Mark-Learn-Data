// size: 1500x2000
// out: comics/terminal/images/1-09-keys-that-save-typing.png
// kit: tools/comic-kit.js
// Reader gets: a few keys do most of the typing for you: tab completes names, up arrow repeats, ctrl + r searches your old commands.
cCaption('an stops typing everything by hand.',150,{size:66});
const ty=frame(90,250,1320,460,'terminal');
text('$ cat .ha',140,ty+90,46,'start');
arrow([[390,ty+80],[520,ty+100],[470,ty+160]],{stroke:BLUE,strokeWidth:3.4});text('tab',540,ty+100,44,'start');
lines(['$ cat .handover.txt','the old city sheet is somewhere in here.','it has typos. do not trust it.'],140,ty+210,46,68);
highlight(100,800,260,60);
[['tab','finishes a name'],['up arrow','brings back the last command'],['ctrl + r','searches old commands'],['ctrl + a','jumps to the start of the line'],['ctrl + e','jumps to the end'],['ctrl + w','deletes one word']].forEach(([k,d],i)=>{
  const y=780+i*120;rect(100,y,260,95,{strokeWidth:3.2});text(k,230,y+62,46);text(d,410,y+62,46,'start');});
const gy=1880,s=0.5,head=gy-790*s;
person(700,1900,{s,pose:'wave',mood:'happy',look:-1});
text('an',590,1800,48);
cBubble('three letters and tab. done.',1130,1610,{to:[735,1515],size:46,maxW:420});
signature();
