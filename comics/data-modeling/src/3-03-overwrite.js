// size: 1500x2000
// out: comics/data-modeling/images/3-03-overwrite.png
// kit: tools/comic-kit.js
// Reader gets: type 1 writes the new value over the old one, which is right for a mistake and wrong for a real change.
// tb3(x,y,cols,rows,{size,rh,hh}): cols = [[header,width,'end'?]]; returns the bottom y
const tb3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||66,hh=o.hh||rh,w=cols.reduce((a,c)=>a+c[1],0),h=hh+rh*rows.length;
  rect(x,y,w,h,{strokeWidth:3});line(x,y+hh,x+w,y+hh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const end=c[2]==='end',tx=end?cx+c[1]-18:cx+16,a=end?'end':'start',hs=c[0].split('\n');
    hs.forEach((l,k)=>text(l,tx,y+hh/2+sz*0.32+(k-(hs.length-1)/2)*sz*1.1,sz,a,GREY));
    rows.forEach((r,j)=>text(String(r[i]),tx,y+hh+rh*j+rh/2+sz*0.32,sz,a));cx+=c[1];});
  return y+h;};
const tick=(x,y)=>{curve([[x,y],[x+14,y+20],[x+22,y+26]],{strokeWidth:5});curve([[x+22,y+26],[x+40,y-8],[x+68,y-34]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
cCaption('first answer: write over the old value. this is called type 1.',150,{size:64});
text('one row per listing',120,385,42,'start',GREY);
highlight(806,512,300,70);
tb3(120,410,[['listing_id',250,'end'],['title',410],['room_type',600]],[[8,'Train Street Flat','']],{size:44,rh:180,hh:80});
text('entire home',820,564,50,'start');
text('private room',820,640,44,'start',GREY);line(810,628,1090,622,{strokeWidth:4});
rect(60,780,660,380,{strokeWidth:3});rect(780,780,660,380,{strokeWidth:3});
text('good for a mistake',390,855,48);text('bad for a real change',1110,855,48);
text('Hanio',300,970,54);line(220,955,385,950,{strokeWidth:4});text('Hanoi',500,970,54);tick(355,1070);
text('january now says',1110,950,48);text('entire home',1110,1015,48);cross(1110,1095);
const gy=1890,s=0.6,head=gy-790*s;
person(220,gy,{s,mood:'neutral',look:1});
person(1280,gy,{s,mood:'unsure',look:-1});
cBubble('the app does the same. the old value is gone.',540,1330,{to:[230,head-6],size:46,maxW:430});
cBubble('fine for a typo. not for a home that really changed.',870,1680,{to:[1275,head-6],size:46,maxW:440});
cLabel('tuan',270,1700);cLabel('an',1330,1700);
signature();
