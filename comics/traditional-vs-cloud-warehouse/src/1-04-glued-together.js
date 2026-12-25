// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-04-glued-together.png
// kit: tools/comic-kit.js
// Reader gets: in a shared-nothing warehouse, one more disk means one more processor, and the rows must be spread again over all machines.
// chip: a processor, drawn as a small square with pins
const chip=(x,y,w,h,o={})=>{for(let i=1;i<4;i++){line(x+w*i/4,y-14,x+w*i/4,y,{strokeWidth:2.4,...o});line(x+w*i/4,y+h,x+w*i/4,y+h+14,{strokeWidth:2.4,...o});}
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',...o});};
cCaption('the disks are full.\nthe processors are half asleep.',150,{size:64,maxW:1300});
const s=0.52,gy=900,head=gy-790*s;
person(190,gy,{s,pose:'think',look:1});
person(1250,gy,{s,look:-1});
cBubble('can we add only a disk?',560,450,{to:[262,555],size:50,maxW:400});
cBubble('usually not.\na disk comes with a processor.',850,745,{to:[1180,600],size:48,maxW:470});
cLabel('an',190+75*s,gy-150*s);cLabel('tuan',1250+75*s,gy-150*s);
const yT=1070;
[0,1,2,3,4].forEach(i=>{const x=i<4?40+i*255:1200,cx=x+120,o=i<4?{}:{strokeWidth:4.4};
  rect(x,yT,240,460,{strokeWidth:3.4,...o});
  if(i<4)text('z z z',cx,yT+48,40,'middle',GREY);
  chip(x+13,yT+75,214,76);text('processor',cx,yT+126,38);
  cyl(x+25,yT+185,190,250);
  if(i<4){text('100',cx,yT+297,54,'middle',GREY);line(x+68,yT+283,x+172,yT+275,{strokeWidth:3.6});
    text('80',cx,yT+360,62);text('rows',cx,yT+403,38);}
  else{highlight(x+62,yT+302,116,68);text('80',cx,yT+360,62);text('rows',cx,yT+403,38);}
  if(i<4){line(cx,yT+470,cx,yT+545,{strokeWidth:2.8});text('20 rows',cx+14,yT+522,38,'start');}});
line(160,yT+545,1320,yT+545,{strokeWidth:2.8});arrow([[1320,yT+545],[1320,yT+520],[1320,yT+475]],{strokeWidth:2.8});
text('the new one',1320,yT-22,44);
text('the rows are dealt out again, over all five.',750,1725,52);
text('each machine keeps its own rows: shared-nothing',750,1795,46);
text('a drawing, not real counts',750,1868,40,'middle',GREY);
signature();
