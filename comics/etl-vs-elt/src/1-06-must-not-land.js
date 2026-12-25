// size: 1500x2000
// out: comics/etl-vs-elt/images/1-06-must-not-land.png
// kit: tools/comic-kit.js
// Reader gets: personal data (PII) such as passport numbers are often not allowed in the warehouse. Then a small T has to drop or mask it before the load.
// a wall edge at x with an open door: the gap goes from y to y+h, the leaf swings to the left
const openDoor=(x,y,h,w=90)=>{rect(x-9,y,18,h,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
  add(rc.polygon([[x,y],[x-w,y+34],[x-w,y+h+34],[x,y+h]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));ell(x-w+18,y+h*0.55,14,18,{strokeWidth:2.6});};
// tab(x,y,cols,rows): a table with a header line. cols = [[name, x offset, 'end'?]]
const tab=(x,y,w,cols,rows,o={})=>{const z=o.size||42,rh=o.rh||62;rect(x,y,w,rh*(rows.length+1)+14,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});
  line(x,y+rh+4,x+w,y+rh+4,{strokeWidth:2.4});
  cols.forEach(([n,dx,a])=>text(n,x+dx,y+rh*0.72,z*0.95,a||'start',GREY));
  rows.forEach((r,j)=>r.forEach((v,i)=>text(String(v),x+cols[i][1],y+4+rh*(j+1)+rh*0.72,z,cols[i][2]||'start',(o.grey||[]).includes(j)?GREY:INK)));return y+rh*(rows.length+1)+14;};

const scrawl=(x,y)=>curve([[x,y],[x+28,y-20],[x+44,y+8],[x+76,y-18],[x+96,y+8],[x+128,y-18],[x+150,y+6],[x+186,y-14]],{strokeWidth:3});
cCaption('but what if a file has passport numbers, and they must not go in?',130,{size:60,maxW:1240});
const people=[[1,'Trang Phan'],[2,'Long Nguyen'],[5,'Jia Koh']];
text('users.csv',65,345,46,'start');
tab(60,370,620,[['id',110,'end'],['full_name',160]],people,{size:46,rh:74});
highlight(778,376,372,296);
rect(770,370,390,310,{strokeWidth:3});line(770,448,1160,448,{strokeWidth:2.4});text('passport_no',800,424,44,'start',GREY);
[0,1,2].forEach(i=>scrawl(830,505+i*72));
line(725,320,725,790,{strokeWidth:3.4,strokeLineDash:[20,16],roughness:0.6});
// scissors, cutting upwards along the dashed line
line(708,870,738,770,{strokeWidth:4});line(742,870,712,770,{strokeWidth:4});ell(698,892,40,48,{strokeWidth:3.6});ell(752,892,40,48,{strokeWidth:3.6});
text('small T: cut',790,850,48,'start');
arrow([[1170,520],[1290,560],[1310,690]],{strokeWidth:3.4});
text('stays outside',1300,750,46);
cyl(800,900,620,500,{strokeWidth:3.6});openDoor(800,1010,210,85);
arrow([[330,700],[330,860],[420,1000],[640,1062],[850,1062]],{strokeWidth:3.4});
text('users',880,1076,48,'start');text('no passport_no',1370,1076,38,'end',GREY);
tab(870,1102,500,[['id',90,'end'],['full_name',130]],people,{size:40,rh:53});
const gy=1870,s=0.6,head=gy-790*s;
person(190,gy,{s,look:1,mood:'unsure'});person(1290,gy,{s,look:-1,mood:'happy'});
cBubble('if i load first, it is already inside.',345,1188,{to:[190,head-2],size:44,maxW:420});
cBubble('so i cut that column\nbefore the door. all the\nrows still go in.',790,1610,{to:[1235,head+75],size:46,maxW:700});
cLabel('an',240,gy-200*s);cLabel('tuan',1245,gy-130*s,{side:'left'});
signature();
