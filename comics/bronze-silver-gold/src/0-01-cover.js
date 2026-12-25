// size: 1500x2000
// out: comics/bronze-silver-gold/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: bronze keeps a row as it came, silver cleans it, and gold turns it into a number people can use.
// rack(x,y,w,hs): two posts and one board per height in hs, from top to bottom. Returns the top y of every board.
const rack=(x,y,w,hs)=>{const h=hs.reduce((a,b)=>a+b,0);
  [x,x+w-24].forEach(px=>rect(px,y-40,24,h+100,{strokeWidth:3}));let by=y;
  return hs.map(v=>{by+=v;rect(x-22,by,w+44,24,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});return by;});};
// a paper card with a tilt; the text turns with it
const slip=(cx,by,w,h,deg,parts)=>{const n0=svg.childNodes.length;rect(cx-w/2,by-h,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
  parts.forEach(([s,dx,sz])=>text(s,cx-w/2+dx,by-h/2+sz*0.33,sz,'start'));
  [...svg.childNodes].slice(n0).forEach(n=>n.setAttribute('transform',`rotate(${deg} ${cx} ${by})`));};
text('bronze, silver, gold',W/2,270,128);
text('one messy row climbs three shelves.',W/2,400,58);
const [g,s,b]=rack(420,570,980,[350,360,430]);
text('gold',480,g-262,60,'start');text('silver',480,s-270,60,'start');text('bronze',480,b-335,60,'start');
highlight(640,g-178,540,106);
text('Da Nang',910,g-212,56);text('23,950,000',910,g-92,96);text('after ads',910,g-20,44,'middle',GREY);
slip(910,s,800,130,0,[['7',40,58],['Da Nang',150,58],['4500000',500,58]]);
slip(905,b-138,800,120,-3,[['7',40,58],['Da Nagn',150,58],['4,500,000',480,58]]);
slip(915,b,800,120,1,[['7',40,58],['Da Nagn',150,58],['4,500,000',480,58]]);
person(210,1790,{s:0.95,look:1,mood:'happy',pose:'point',to:[430,1180]});
signature();
