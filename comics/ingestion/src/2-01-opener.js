// size: 1500x2000
// out: comics/ingestion/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about a pipeline that survives failed requests and fetches only what changed.
const y0=cChapter('chapter 2','fail, wait, remember','the first copy is in. now do it again every day');
const dy=y0+420;
line(110,dy,200,dy,{strokeWidth:4}); line(200,dy,222,dy-34,{strokeWidth:4}); line(250,dy+34,272,dy,{strokeWidth:4}); arrow([[272,dy],[370,dy]],{strokeWidth:4});
text('503',236,dy-80,60);
arrow([[430,dy],[550,dy]]);
ell(720,dy,230,230); line(720,dy,720,dy-80,{strokeWidth:4}); line(720,dy,780,dy+30,{strokeWidth:4});
[[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b])=>line(720+a*88,dy+b*88,720+a*108,dy+b*108));
arrow([[890,dy],[1010,dy]],{stroke:BLUE,strokeWidth:3.4});
cyl(1080,dy-150,300,340);
rect(1090,dy-20,280,110,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8}); ell(1230,dy-20,26,26,{fill:INK,fillStyle:'solid'});
text('stopped here',1230,dy+50,40);
signature();
