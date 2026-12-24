// size: 1500x2000
// out: comics/normal-forms/images/1-06-third-form.png
// kit: tools/comic-kit.js
// Reader gets: third normal form (3NF) means no column hangs on another column that is not the key: the region follows the city, so cities get a table.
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
cCaption('step three: the region follows the city, not the home.',150,{size:64,maxW:1100});
[['home 14','listing_id',240],['Da Nang','city',750],['Central','region',1260]].forEach(([a,b,x])=>{ell(x,430,330,150,{strokeWidth:3});text(a,x,447,54);text(b,x,550,40,'middle',GREY);});
arrow([[415,430],[490,424],[572,430]],{strokeWidth:4});arrow([[925,430],[1000,424],[1082,430]],{strokeWidth:4});
text('is in',493,400,40);text('is in',1003,400,40);
text('third normal form, 3NF',750,628,46);
text('listings',60,690,46,'start');
nt(60,710,[['listing_id',195,'end'],['title',285],['city_id',155,'end']],[['4','Quiet Attic','1'],['9','Beach Cabin','2'],['10','Lantern House','3'],['14','Sunrise Suite','2']],{size:42});
arrow([[715,900],[790,890],[885,900]],{stroke:BLUE,strokeWidth:6});
text('cities',905,690,46,'start');
nt(905,710,[['city_id',168,'end'],['city',187],['region',180]],[['1','Hanoi','North'],['2','Da Nang','Central'],['3','Hoi An','Central']],{size:42,hi:[1,2],hw:158});
lines(['the region was written','24 times. now 6 times.'],905,1070,40,56,'start',GREY);
const gy=1860,s=0.55,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});
person(1290,gy,{s,mood:'happy',look:-1});
cBubble('so the region is a fact about the city.',500,1245,{to:[225,head-4],size:48,maxW:520});
cBubble('yes. the home only keeps a city_id.',850,1610,{to:[1225,head+60],size:48,maxW:480});
cLabel('hoa',210+75*s,gy-200*s);cLabel('an',1290+75*s,gy-200*s);
signature();
