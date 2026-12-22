// size: 1500x2000
// out: comics/airflow/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: Chapter 3 is about pipelines that wait, choose a path and handle failure.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

const y0=cChapter('chapter 3','wait, choose, fail well','real life is late, messy and sometimes down');
const dy=Math.max(y0+120,940);
c3box(120,dy+110,300,140,'');
arrow([[430,dy+180],[600,dy+180],[700,dy+180]]);
arrow([[700,dy+180],[860,dy+80],[1040,dy+40]]);
arrow([[700,dy+180],[860,dy+280],[1040,dy+320]]);
c3box(1060,dy-30,280,140,'');c3tick(1200,dy+40,44);
rect(1060,dy+250,280,140,{strokeWidth:2.8,strokeLineDash:[18,14]});
const gy=1880,s=0.6;
person(330,gy,{s,pose:'think',look:1});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
