// size: 1500x2000
// out: comics/streaming/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about reading a topic: in order, together, and from the right place.
const y0=cChapter('chapter 2','many readers, one log','the events are there. an has to read them');
const bw=100,x0=250;
[0,1,2].forEach(r=>{const y=y0+110+r*215;
  line(x0-40,y+bw+8,x0+10*bw+40,y+bw+8,{strokeWidth:5});
  for(let i=0;i<10;i++){rect(x0+i*bw,y,bw,bw,{strokeWidth:2.8,roughness:1});text(String(i),x0+i*bw+bw/2,y+bw+54,38,'middle',GREY);}});
// three small readers, each with a bookmark at a different box
[[350,2],[750,5],[1150,8]].forEach(([cx,box],r)=>{const ry=y0+860,ly=y0+110+r*215,bx=x0+box*bw+30;
  const c=r===1?BLUE:INK;
  add(rc.polygon([[bx,ly-30],[bx+40,ly-30],[bx+40,ly+55],[bx+20,ly+35],[bx,ly+55]],O({stroke:c,fill:c,fillStyle:r===1?'solid':'hachure',strokeWidth:3})));
  rect(cx-90,ry,180,120,{strokeWidth:3}); line(cx-90,ry+34,cx+90,ry+34,{strokeWidth:2});
  ell(cx-30,ry+68,14,18,{fill:INK,fillStyle:'solid'}); ell(cx+30,ry+68,14,18,{fill:INK,fillStyle:'solid'});
  curve([[cx-22,ry+92],[cx,ry+103],[cx+22,ry+92]],{strokeWidth:2.4});
  text('reader '+(r+1),cx,ry+180,42);});
signature();
