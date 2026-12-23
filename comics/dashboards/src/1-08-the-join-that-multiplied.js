// size: 1500x2000
// out: comics/dashboards/images/1-08-the-join-that-multiplied.png
// kit: tools/comic-kit.js
// Reader gets: joining two tables with different grains repeats rows, so group both to the same grain before the join.
// tb: sketched table, one text() per cell; cols = [name, width, 'end' for numbers]
const tb=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al],i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const tx=al==='end'?cx+cw-18:cx+18,an=al==='end'?'end':'start';text(n,tx,y+rh*0.7,sz,an,GREY);
    rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,an));cx+=cw;});return y+h;};
const tick=(x,y)=>{line(x-24,y,x-6,y+20,{strokeWidth:5,roughness:0.8});line(x-6,y+20,x+30,y-26,{strokeWidth:5,roughness:0.8});};
const nope=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5,roughness:0.8});line(x+22,y-22,x-22,y+22,{strokeWidth:5,roughness:0.8});};
cCaption('141 visits turn into 1,410. the join repeated one row ten times.',140,{size:62,maxW:1200});
const vrow=(x,y,end,w=500)=>{rect(x,y,w,76,{strokeWidth:2.8});text('2025-12-12',x+20,y+51,38,'start');text('partner',x+245,y+51,38,'start');text(end,x+w-20,y+51,38,'end');};
const slip=(x,y)=>rect(x,y,130,22,{strokeWidth:2,roughness:0.9});
text('join first',80,345,52,'start');nope(370,330);
vrow(50,480,'141');
for(let i=0;i<10;i++){slip(660,370+i*31);line(550,518,660,381+i*31,{strokeWidth:1.6,stroke:GREY,roughness:0.6});}
text('10 bookings',725,720,38,'middle',GREY);
arrow([[802,520],[830,510],[865,520]]);
tb(880,370,[['channel',220],['status',170],['visits',160,'end']],[['partner','paid','141'],['partner','paid','141'],['partner','paid','141']],38,58);
text('. . .',1155,645,44);text('10 rows',1155,700,38,'middle',GREY);
highlight(825,748,170,70);
text('sum(visits) = 1,410',760,800,54);
line(60,860,1440,860,{stroke:GREY,strokeWidth:2});
text('group first, then join',80,940,52,'start');tick(660,920);
for(let i=0;i<10;i++){slip(50,990+i*31);line(180,1001+i*31,280,1128,{strokeWidth:1.6,stroke:GREY,roughness:0.6});}
text('10 bookings',150,1345,38,'middle',GREY);
vrow(280,1090,'10 paid',570);
text('+',890,1147,70);
vrow(930,1090,'141');
text('GROUP BY created_at, channel',280,1225,40,'start');
text('141 visits, 10 paid bookings',900,1315,54);
text('this is called a fan-out',430,345,40,'start',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(130,gy,{s,mood:'neutral',look:1});
person(1360,gy,{s,mood:'unsure',look:-1});
cBubble('no error. just a wrong number.',830,1545,{to:[1345,head],size:44,maxW:420});
cBubble('one row should meet one row.',590,1800,{to:[150,head],size:44,maxW:400});
text('tuan',130,1955,44);
cLabel('an',1325,1780,{side:'left'});
signature();
