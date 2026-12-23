// size: 1500x2000
// out: comics/ingestion/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about loads that can run twice, miss nothing, and survive a change in the source.
cChapter('chapter 3','nothing lost,\nnothing doubled','the pipeline remembers.\nnow real life happens to it');
// table with three slips
line(100,1560,1400,1560,{strokeWidth:4});line(190,1560,170,1760);line(1310,1560,1330,1760);
[190,420].forEach(x=>{rect(x,1300,200,240,{strokeWidth:3.2,fill:'#fff',fillStyle:'solid'});text('44',x+100,1445,70);});
rect(690,1300,200,240,{strokeWidth:2.6,strokeLineDash:[18,16]});text('77',790,1445,70,'middle',GREY);
const zz=[[1070,1300],[1270,1300]];for(let i=1;i<=8;i++)zz.push([1270+(i%2?28:0),1300+i*30]);zz.push([1070,1540]);
add(rc.polygon(zz,O({strokeWidth:3.2,roughness:0.8})));text('571',1170,1445,70);
signature();
