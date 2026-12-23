// size: 1500x2000
// out: comics/data-modeling/images/3-02-the-report-changed.png
// kit: tools/comic-kit.js
// Reader gets: when a home changes, an old booking joined to today's listing is reported as something it was not.
// tb3(x,y,cols,rows,{size,rh,hh}): cols = [[header,width,'end'?]]; returns the bottom y
const tb3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||66,hh=o.hh||rh,w=cols.reduce((a,c)=>a+c[1],0),h=hh+rh*rows.length;
  rect(x,y,w,h,{strokeWidth:3});line(x,y+hh,x+w,y+hh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const end=c[2]==='end',tx=end?cx+c[1]-18:cx+16,a=end?'end':'start',hs=c[0].split('\n');
    hs.forEach((l,k)=>text(l,tx,y+hh/2+sz*0.32+(k-(hs.length-1)/2)*sz*1.1,sz,a,GREY));
    rows.forEach((r,j)=>text(String(r[i]),tx,y+hh+rh*j+rh/2+sz*0.32,sz,a));cx+=c[1];});
  return y+h;};
cCaption('hoa opens january again. an old booking has moved.',150,{size:64});
const win=(x,title,type)=>{const y=frame(x,350,680,440,'browser');text(title,x+195,399,38,'start',GREY);
  text('booking 43',x+50,y+80,46,'start');text('Train Street Flat',x+50,y+160,46,'start');
  text(type,x+50,y+250,50,'start');text('3,000,000',x+50,y+330,46,'start');};
highlight(806,628,300,70);
win(50,'seen in january','private room');win(770,'seen today','entire home');
text('app.listing_changes, listing 8',195,890,44,'start');
tb3(195,915,[['changed_on',330],['room_type',360],['nightly_price_vnd',420,'end']],
  [['2019-10-26','private room','600,000'],['2020-02-01','entire home','700,000'],['2020-05-20','entire home','900,000']],{size:40,rh:70});
ell(320,1090,300,72,{stroke:BLUE,strokeWidth:4,roughness:1});
const gy=1890,s=0.56,head=gy-790*s;
person(210,gy,{s,mood:'unsure',look:1});
person(1290,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('this booking was a private room. who changed my report?',580,1400,{to:[220,head-6],size:46,maxW:460});
cBubble('nobody. the home changed in february.',890,1700,{to:[1285,head-6],size:46,maxW:420});
cLabel('hoa',260,1720);cLabel('an',1340,1720);
signature();
