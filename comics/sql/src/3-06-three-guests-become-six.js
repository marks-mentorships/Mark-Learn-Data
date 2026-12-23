// size: 1500x2000
// out: comics/sql/images/3-06-three-guests-become-six.png
// kit: tools/comic-kit.js
// Reader gets: joining one row to many repeats it, so its numbers are added more than once and no error says so.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
const tick=(x,y)=>curve([[x,y],[x+14,y+20],[x+52,y-30]],{strokeWidth:5});
const cross=(x,y)=>{line(x,y-25,x+45,y+20,{strokeWidth:5});line(x+45,y-25,x,y+20,{strokeWidth:5});};
cCaption('booking 36 has 3 guests and 2 payments. an joins the tables and adds up.',130,{size:60,maxW:1320});
rect(100,345,470,110,{strokeWidth:3.2}); text('booking 36, 3 guests',335,415,44);
[['33.00',300],['77.00',430]].forEach(([a,y])=>{rect(880,y,360,100,{strokeWidth:3.2});text('payment '+a,1060,y+64,44);
  arrow([[575,400],[720,(400+y+50)/2],[872,y+50]],{strokeWidth:2.8});});
text('joined',40,545,42,'start');
tbl(40,565,[150,200,230],54,[['id','guests','amount'],['36','3','33.00'],['36','3','77.00']],'rrr');
highlight(320,837,66,48);
tbl(150,775,[240,240],58,[['guests','amount'],['6','110.00']],'rr');
cross(245,935); tick(470,935);
rect(720,580,750,370,{strokeWidth:2.4,stroke:GREY});
text('the check, on the whole table',1095,645,42);
tbl(835,680,[280,240],58,[['joined_rows','bookings'],['321','215']],'rr');
text('not equal? then rows repeat:',1095,865,40,'middle',GREY);
text('a fan-out',1095,915,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'unsure',look:1});
person(1360,gy,{s,mood:'unsure',look:-1});
cLabel('linh',178,gy-220*s);
cLabel('an',1322,gy-220*s,{side:'left'});
cBubble('three people booked. who are the other three?',420,1270,{to:[165,head],size:46,maxW:430});
cBubble('the join copied the booking. so it copied the guests.',1080,1270,{to:[1335,head],size:46,maxW:430});
signature();
