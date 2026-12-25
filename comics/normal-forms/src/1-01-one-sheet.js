// size: 1500x2000
// out: comics/normal-forms/images/1-01-one-sheet.png
// kit: tools/comic-kit.js
// Reader gets: one sheet with homes, hosts and cities together is easy to read, and it works until something changes.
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
cCaption('hoa keeps homes, hosts and cities in one sheet.',150,{size:64,maxW:1100});
nt(65,295,[['listing_id',195,'end'],['title',305],['hosts',285],['joined_on',235],['city',175],['region',175]],[
  ['9','Beach Cabin',['Quang Bui 50,','Hieu Ly 50'],['2019-09-14,','2019-09-30'],'Da Nang','Central'],
  ['10','Lantern House','Duc Mai 100','2019-10-08','Hoi An','Central'],
  ['14','Sunrise Suite',['Quang Bui 50,','Nga Ho 30,','Duc Mai 20'],['2019-09-14,','2019-10-04,','2019-10-08'],'Da Nang','Central'],
  ['24','Blue Door','Quang Bui 100','2019-09-14','Da Nang','Central']]);
lines(['the number after a host: their share of the money, in percent.','4 of the 24 homes. the site calls a home a listing.'],W/2,875,40,52,'middle',GREY);
const gy=1870,s=0.58,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
person(1080,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('i see everything at once. why change it?',400,1135,{to:[305,head-6],size:50,maxW:420});
cBubble('it works, until something changes.',1090,1130,{to:[1080,head-6],size:50,maxW:420});
cLabel('hoa, marketing',300+75*s,gy-200*s);cLabel('an, analyst',1080+75*s,gy-200*s);
signature();
