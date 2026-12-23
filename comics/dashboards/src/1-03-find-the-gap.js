// size: 1500x2000
// out: comics/dashboards/images/1-03-find-the-gap.png
// kit: tools/comic-kit.js
// Reader gets: two correct queries gave two revenues because one of them also counts pending bookings.
// tb: sketched table, one text() per cell; cols = [name, width, 'end' for numbers]
const tb=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al],i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const tx=al==='end'?cx+cw-18:cx+18,an=al==='end'?'end':'start';text(n,tx,y+rh*0.7,sz,an,GREY);
    rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,an));cx+=cw;});return y+h;};
const tick=(x,y)=>{line(x-24,y,x-6,y+20,{strokeWidth:5,roughness:0.8});line(x-6,y+20,x+30,y-26,{strokeWidth:5,roughness:0.8});};
const nope=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5,roughness:0.8});line(x+22,y-22,x-22,y+22,{strokeWidth:5,roughness:0.8});};
cCaption('hoa says 1.20M. bao says 1.35M. an lists the rows behind both numbers.',150,{size:62,maxW:1250});
rect(60,330,500,170,{strokeWidth:2.8});text('hoa',90,385,40,'start',GREY);text("WHERE status = 'paid'",90,455,38,'start');
rect(610,330,830,170,{strokeWidth:2.8});text('bao',640,385,40,'start',GREY);text("WHERE status IN ('paid', 'pending')",640,455,38,'start');
highlight(250,765,1000,80);
tb(250,585,[['status',320],['amount',320,'end'],['hoa',180],['bao',180]],[['paid','1,200,000','',''],['pending','150,000','',''],['cancelled','104,630','','']],46,90);
[[1,1],[0,1],[0,0]].forEach((r,j)=>r.forEach((v,i)=>(v?tick:nope)(980+i*180,720+j*90)));
text('1,200,000 + 150,000 = 1,350,000',W/2,1025,56);
text('same name, two rules = metric drift',W/2,1095,44,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'neutral',look:1});
person(750,gy,{s,mood:'happy'});
person(1270,gy,{s,mood:'neutral',look:-1});
cBubble('nobody added wrong. you count different rows.',510,1260,{to:[735,head],size:44,maxW:620});
cBubble('pending money is still money, no?',1185,1260,{to:[1270,head],size:44,maxW:400});
cLabel('hoa',275,1740);cLabel('an',795,1740);cLabel('bao',1315,1740);
signature();
