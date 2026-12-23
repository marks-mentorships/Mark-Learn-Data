// size: 1500x2000
// out: comics/streaming/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about streaming: events that arrive one by one and are written down in order.
text('streaming,',750,250,120);text('drawn',750,390,120);
text('a comic in four chapters',750,500,56,'middle',GREY);
// phone
rect(40,760,130,250,{strokeWidth:3});line(80,785,130,785,{strokeWidth:2.4});ell(105,975,28,28,{strokeWidth:2.4});
// the long row: boxes grow and step down to the right
const ws=[75,80,90,95,105,130,170,115,210,170];
let x=175,y=840;const at=[];
ws.forEach((w,i)=>{at.push([x,y,w]);x+=w+6;y+=22;});
const [lx,ly,lw]=at[9];
highlight(lx+8,ly+8,lw-16,94);
at.forEach(([x,y,w],i)=>{rect(x,y,w,110,{strokeWidth:3});text(String(i),x+w/2,y+160,38,'middle',GREY);});
[[4,'paid'],[6,'booked'],[8,'cancelled'],[9,'booked']].forEach(([i,s])=>{const [x,y,w]=at[i];text(s,x+w/2,y+68,38);});
// box 9 is just landing
line(lx+40,ly-70,lx+35,ly-20);line(lx+120,ly-70,lx+125,ly-20);
const gy=1830,s=0.66;
person(1120,gy,{s,pose:'point',mood:'happy',look:1,to:[lx+60,ly+190]});
text('an',1120,gy+80,52);
signature();
