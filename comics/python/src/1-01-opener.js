// size: 1500x2000
// out: comics/python/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about writing a first script and working with one booking, then a few.
cChapter('chapter 1','first lines','an writes a script for one booking, then for a few');
const slip=(x,y,t)=>{rect(x,y,280,110,{fill:'#fff',fillStyle:'solid',strokeWidth:3});if(t)text(t,x+140,y+72,52);};
slip(140,1010,'B0001');
arrow([[470,1065],[700,1040],[930,1065]],{stroke:BLUE,strokeWidth:4});
[3,2,1,0].forEach(i=>slip(1030+i*14,960+i*55));
frame(360,1300,780,250,'editor');
text('print("Hello, data")',750,1485,54);
signature();
