// size: 1500x2000
// out: comics/normal-forms/images/1-09-the-price-of-tidy.png
// kit: tools/comic-kit.js
// Reader gets: tidy tables have a price: to read revenue by region you join three tables.
// nt(x,y,[[header,width,'end'?]],rows,{size,hh,pad,hi:[row,col,line]}): a table; a cell can hold several lines. Returns {ys,hs,b,r}.
const nt=(x,y,cols,rows,o={})=>{const sz=o.size||40,lh=sz*1.3,hh=o.hh||70,pad=o.pad||20,cx=[],ys=[];
  let t=x;cols.forEach(c=>{cx.push(t);t+=c[1];});const r=t;
  const hs=rows.map(q=>Math.max(...q.map(v=>[].concat(v).length))*lh+pad);t=y+hh;hs.forEach(h=>{ys.push(t);t+=h;});
  if(o.hi){const [a,b,k=0]=o.hi;highlight(cx[b]+6,ys[a]+pad/2+k*lh,o.hw||cols[b][1]-12,lh);}
  rect(x,y,r-x,t-y,{strokeWidth:3});line(x,y+hh,r,y+hh,{strokeWidth:2.4});
  ys.slice(1).forEach(v=>line(x,v,r,v,{strokeWidth:1.2,stroke:GREY,roughness:0.6}));
  cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?cx[i]+c[1]-18:cx[i]+16,a=end?'end':'start';text(c[0],tx,y+hh/2+sz*0.32,sz,a,GREY);
    rows.forEach((q,j)=>[].concat(q[i]).forEach((v,k)=>text(v,tx,ys[j]+pad/2+lh*k+sz*0.95,sz,a,v==='NULL'?GREY:INK)));});
  return {ys,hs,b:t,r};};
cCaption('tidy has a price. linh asks for the revenue by region.',150,{size:64,maxW:1150});
const nm=(n,x,y)=>text(n,x,y,46,'start');
nm('bookings',60,345);nt(60,365,[['booking_id',235,'end'],['listing_id',205,'end'],['amount_vnd',260,'end']],[['44','2','1,500,000']],{size:42});
nm('listings',700,605);nt(700,625,[['listing_id',205,'end'],['title',370],['city_id',165,'end']],[['2','Lake View Studio','1']],{size:42});
nm('cities',60,865);nt(60,885,[['city_id',165,'end'],['city',160],['region',170]],[['1','Hanoi','North']],{size:42,hi:[0,2],hw:130});
arrow([[445,520],[467,650],[560,700],[685,700]],{strokeWidth:4});text('join 1',500,625,44,'start');
arrow([[1370,780],[1330,850],[1150,905],[570,945]],{strokeWidth:4});text('join 2',900,875,44,'start');
const y0=frame(790,990,650,365,'editor','revenue by region');
[['Central','524,550,000'],['North','287,300,000'],['South','156,250,000'],['Singapore','25,650,000']].forEach(([a,b],k)=>{text(a,830,y0+60+k*66,44,'start');text(b,1400,y0+60+k*66,44,'end');});
text('finished stays, in VND',1440,1405,38,'end',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});
person(1220,gy,{s,mood:'neutral',look:-1});
cBubble('the region is not in the bookings?',400,1220,{to:[200,head-4],size:46,maxW:440});
cBubble('no. each time, it takes two joins.',850,1620,{to:[1155,head+65],size:46,maxW:440});
cLabel('linh, founder',190+75*s,gy-120*s);cLabel('an',1220+75*s,gy-200*s);
signature();
