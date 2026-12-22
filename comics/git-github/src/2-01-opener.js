// size: 1500x2000
// out: comics/git-github/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about undoing mistakes and trying ideas on a side lane.
const gDot=(x,y,h,lost)=>{ell(x,y,50,50,lost?{stroke:GREY,strokeWidth:1.6,fill:'#fff',fillStyle:'solid'}:{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  text(h,x,y+68,38,'middle',lost?GREY:INK);};
const gLink=(a,b,c,d,col)=>{const t=Math.atan2(d-b,c-a);line(a+28*Math.cos(t),b+28*Math.sin(t),c-28*Math.cos(t),d-28*Math.sin(t),{strokeWidth:2.8,stroke:col||INK});};
const gBox=(s,x,y,col)=>{const w=s.length*19+44;rect(x-w/2,y-34,w,66,{strokeWidth:2.6,stroke:col||INK,fill:'#fff',fillStyle:'solid'});text(s,x,y+12,38,'middle',col||INK);};
cChapter('chapter 2','undo and branches','an makes mistakes, and makes them safely');
const xs=[350,600,850,1100];
xs.slice(1).forEach((x,i)=>gLink(xs[i],1050,x,1050));
curve([[615,1072],[680,1230],[822,1250]],{strokeWidth:2.8}); gLink(850,1250,1100,1250);
[...xs.map(x=>[x,1050]),[850,1250],[1100,1250]].forEach(([x,y])=>ell(x,y,50,50,{fill:'#fff',fillStyle:'solid'}));
arrow([[1110,1000],[920,890],[620,880],[380,995]],{stroke:BLUE,strokeWidth:4});
const gy=1860,s=0.6;
person(330,gy,{s,pose:'think',mood:'neutral',look:1});
cLabel('an',375,gy-190);
signature();
