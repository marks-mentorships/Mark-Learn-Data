// size: 1500x2000
// out: comics/normal-forms/images/1-10-untidy-on-purpose.png
// kit: tools/comic-kit.js
// Reader gets: keep the app in 3NF because it writes all day; in the warehouse a job writes and people read, so you usually copy the city back: denormalize.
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
cCaption('so when is a copy fine? look at who writes.',140,{size:64,maxW:1450});
cyl(45,220,640,760,{curveFitting:1});cyl(815,220,640,760,{curveFitting:1});
text('the app',365,308,56);text('the warehouse',1135,308,56);
text('listings',90,425,42,'start');nt(90,440,[['title',350],['city_id',165,'end']],[['Quiet Attic','1'],['Hidden Alley','1']]);
text('cities',90,722,42,'start');nt(90,737,[['city_id',165,'end'],['city',175],['region',175]],[['1','Hanoi','North']]);
highlight(1128,558,285,134);
text('homes with their city',848,470,42,'start');nt(848,485,[['title',275],['city',155],['region',145]],[['Quiet Attic','Hanoi','North'],['Hidden Alley','Hanoi','North']]);
lines(['Hanoi, North is copied','onto every home there'],848,765,42,54);
arrow([[695,610],[750,604],[805,610]],{stroke:BLUE,strokeWidth:6});text('a job',750,575,42);
rect(45,1015,640,295,{strokeWidth:3});rect(815,1015,640,295,{strokeWidth:3});
text('tidy, in 3NF',365,1085,50);text('copies, denormalized',1135,1085,50);
lines(['take this when','many people write, all day.','one change, one row.'],365,1155,42,58,'middle');
lines(['take this when','one job writes, many read.','the job rebuilds each copy.'],1135,1155,42,58,'middle');
const gy=1870,s=0.5,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});
person(1200,gy,{s,mood:'neutral',look:-1});
cBubble('is it always like this?',500,1465,{to:[210,head+30],size:46,maxW:400});
cBubble('usually. some warehouses stay tidy too.',800,1725,{to:[1140,head+55],size:46,maxW:440});
cLabel('tuan',150+75*s,gy-200*s);cLabel('an',1200+75*s,gy-200*s);
signature();
