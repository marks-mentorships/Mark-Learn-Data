// size: 1500x2000
// out: comics/vm-container-serverless/images/1-03-ten-minutes-a-day.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: a VM costs money while it is on, also when it waits (idle time). A job of ten minutes leaves it idle for 23 hours and 50 minutes a day.
cCaption('say the job needs ten minutes. the VM is on all day.',130,{size:62,maxW:1000});
const cx=750,cy=810,r=430,at=(h,k)=>{const a=h*15*Math.PI/180;return [cx+Math.sin(a)*k,cy-Math.cos(a)*k];};
// a curve through points on the rim: ell() is up to 8% off, and here the slice must be to scale
curve(Array.from({length:49},(_,i)=>at(i/2,r)),{strokeWidth:4.5,roughness:0.4});
for(let h=0;h<24;h++)line(...at(h,h%6?r-24:r-46),...at(h,r-4),{strokeWidth:h%6?2.4:4.5,roughness:0.6});
[['0:00',0,'middle',-22],['6:00',6,'start',16],['12:00',12,'middle',58],['18:00',18,'end',16]].forEach(([t,h,a,dy])=>{const [x,y]=at(h,r+(h%12?26:0));text(t,x,y+dy,48,a,GREY);});
// the slice of ten minutes is drawn to scale: 2.5 degrees
const g=add(rc.polygon([at(2,250),at(2,r),at(2+1/6,r),at(2+1/6,250)],O({stroke:VIOLET,strokeWidth:2,fill:VIOLET,fillStyle:'solid',roughness:0.3})));g.setAttribute('opacity','0.75');
lines(['the job at 2:00:','10 minutes'],1075,375,50,62,'start');arrow([[1115,462],[1065,474],[992,450]],{strokeWidth:3});
vHouse(665,650,170,130,85);text('VM',750,735,56);
text('23 hours 50 minutes',cx,905,70);text('on, and waiting: idle',cx,985,54,'middle',GREY);
const gy=1890,s=0.52,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});person(1300,gy,{s,look:-1});cLabel('linh',235,gy-110);cLabel('tuan',1250,gy-15,{side:'left'});
cBubble('do we pay for the waiting too?',530,1434,{to:[238,head+60],size:48,maxW:420});
cBubble('yes, while it is on.\nswitching it off and on\nis more work for me.',770,1734,{to:[1250,head+76],size:46,maxW:580});
signature();
