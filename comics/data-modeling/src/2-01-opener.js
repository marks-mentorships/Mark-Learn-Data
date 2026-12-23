// size: 1500x2000
// out: comics/data-modeling/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about bookings that vanish and money that is counted twice, and how to stop both.
cChapter('chapter 2', 'numbers you can trust', 'some bookings vanish, some are counted twice');
// scale: the left pan hangs lower than the right one
line(750,1010,750,1650,{strokeWidth:4});
line(590,1660,910,1660,{strokeWidth:4});curve([[640,1660],[750,1610],[860,1660]]);
line(330,1110,1170,910,{strokeWidth:4});ell(750,1010,34,34,{fill:INK,fillStyle:'solid'});
const pan2=(x,y,label,paper)=>{const py=y+350;
  line(x,y,x-200,py);line(x,y,x+200,py);curve([[x-230,py],[x-120,py+55],[x,py+70],[x+120,py+55],[x+230,py]]);line(x-230,py,x+230,py);
  rect(x-160,py-160,320,150,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});
  text(label,x,py-100,46);text(paper,x,py-40,46);return py;};
pan2(330,1110,'app:','400 bookings');
const py=910+350;
line(1170,910,970,py);line(1170,910,1370,py);curve([[940,py],[1050,py+55],[1170,py+70],[1290,py+55],[1400,py]]);line(940,py,1400,py);
rect(1010,py-160,320,150,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});
text('report:',1170,py-100,46);text('?',1170,py-30,70,'middle',BLUE);
signature();
