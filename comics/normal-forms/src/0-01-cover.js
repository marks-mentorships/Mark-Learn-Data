// size: 1500x2000
// out: comics/normal-forms/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: one crowded sheet becomes four small tables, and each fact is written once.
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
text('normal forms 1, 2, 3',W/2,230,120);
text('every fact in one place',W/2,320,50,'middle',GREY);
nt(165,390,[['title',290],['hosts',300],['joined_on',250],['city',170],['region',160]],[
  ['Beach Cabin',['Quang Bui 50,','Hieu Ly 50'],['2019-09-14,','2019-09-30'],'Da Nang','Central'],
  ['Lantern House','Duc Mai 100','2019-10-08','Hoi An','Central'],
  ['Sunrise Suite',['Quang Bui 50,','Nga Ho 30,','Duc Mai 20'],['2019-09-14,','2019-10-04,','2019-10-08'],'Da Nang','Central'],
  ['Blue Door','Quang Bui 100','2019-09-14','Da Nang','Central']],{size:38,pad:14});
arrow([[750,895],[753,950],[750,1015]],{stroke:BLUE,strokeWidth:7});
const s1=(n,x,y)=>text(n,x,y,46,'start');
const T={size:38,pad:8,hh:64};
s1('listing_hosts',85,1085);nt(85,1105,[['listing_id',195,'end'],['host_id',170,'end'],['share_pct',210,'end']],[['9','4','50'],['9','8','50'],['10','10','100'],['14','4','50'],['14','9','30'],['14','10','20'],['24','4','100']],T);
s1('cities',85,1655);nt(85,1675,[['city_id',165,'end'],['city',195],['region',175]],[['2','Da Nang','Central'],['3','Hoi An','Central']],T);
s1('listings',765,1085);nt(765,1105,[['listing_id',195,'end'],['title',285],['city_id',170,'end']],[['9','Beach Cabin','2'],['10','Lantern House','3'],['14','Sunrise Suite','2'],['24','Blue Door','2']],T);
s1('hosts',765,1485);nt(765,1505,[['host_id',170,'end'],['host_name',230],['joined_on',230]],[['4','Quang Bui','2019-09-14'],['8','Hieu Ly','2019-09-30'],['9','Nga Ho','2019-10-04'],['10','Duc Mai','2019-10-08']],{...T,hi:[0,1]});
signature();
