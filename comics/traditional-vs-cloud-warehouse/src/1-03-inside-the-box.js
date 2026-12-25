// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-03-inside-the-box.png
// kit: tools/comic-kit.js
// Reader gets: each machine owns a slice of the rows and has its own processor, and all of them work on one query at once: massively parallel processing, MPP.
// chip: a processor, drawn as a small square with pins; box: one machine, processor above and disk below
const chip=(x,y,w,h,o={})=>{for(let i=1;i<4;i++){line(x+w*i/4,y-14,x+w*i/4,y,{strokeWidth:2.4,...o});line(x+w*i/4,y+h,x+w*i/4,y+h+14,{strokeWidth:2.4,...o});}
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',...o});};
cCaption('inside the box: four machines\nanswer one question together.',140,{size:64,maxW:1200});
const c0=frame(300,290,900,220,'editor');
lines(['SELECT sum(amount_vnd) FROM bookings',"WHERE state = 'checked_out';"],340,c0+58,42,58);
const M=[['1 to 100','283,850,000'],['101 to 200','269,550,000'],['201 to 300','275,450,000'],['301 to 400','164,900,000']];
M.forEach(([r,v],i)=>{const x=60+i*350,cx=x+165;
  arrow([[750+(cx-750)*0.45,520],[750+(cx-750)*0.8,560],[cx,618]],{strokeWidth:2.6});
  rect(x,630,330,450,{strokeWidth:3.4});
  chip(x+55,665,220,86);text('processor',cx,722,40);
  cyl(x+35,790,260,265);text('bookings',cx,915,42);text(r,cx,970,42);
  text(v,cx,1145,44);
  line(cx,1165,750+(cx-750)*0.25,1268,{strokeWidth:2.6});});
highlight(540,1275,420,84);
text('993,750,000',750,1342,68);
text('MPP: massively parallel processing',750,1440,50);
const gy=1890,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
cBubble('each one adds up its own rows. the last step is easy.',800,1640,{to:[300,head+70],size:48,maxW:560});
cLabel('an, analyst',230+75*s,gy-120*s);
signature();
