// size: 1500x2000
// out: comics/spark/images/2-02-narrow.png
// kit: tools/comic-kit.js
// Reader gets: a narrow step, such as filter or map, needs only its own partition, so nothing moves.
const pBox=(x,y,w,h,title,rows,size=42)=>{rect(x,y,w,h,{strokeWidth:3});if(title)text(title,x+w/2,y+48,38,'middle',GREY);
  const y0=title?y+108:y+(h-(rows.length-1)*size*1.35)/2+size*0.32;rows.forEach((r,i)=>text(r,x+w/2,y0+i*size*1.35,size));};
const P=[['Hanoi, 40','Hanoi, 20'],['Da Nang, 30','Da Nang, 50'],['Hanoi, 60','Hoi An, 10']];

cCaption('keep only the long views. each piece can do that alone.',150,{size:62});
text('rdd.filter(lambda r: r[1] >= 40)',W/2,390,54);
const out=['Hanoi, 40','Da Nang, 50','Hanoi, 60'];
[80,560,1040].forEach((x,i)=>{pBox(x,470,380,230,'partition '+(i+1),P[i]);
  arrow([[x+190,730],[x+190,840],[x+190,950]],{strokeWidth:3});pBox(x,980,380,120,'',[out[i]]);});
highlight(466,1164,375,62); text('narrow: no rows move between pieces',W/2,1210,54);
text('also narrow: map, coalesce',W/2,1285,42,'middle',GREY);
const gy=1880,s=0.6,head=gy-790*s;
person(400,gy,{s,mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('nobody has to wait for anybody.',920,1460,{to:[470,head+20],size:48,maxW:460});
cLabel('an',350,gy-220,{side:'left'});
signature();
