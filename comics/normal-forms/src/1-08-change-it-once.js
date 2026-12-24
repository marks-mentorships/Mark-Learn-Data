// size: 1500x2000
// out: comics/normal-forms/images/1-08-change-it-once.png
// kit: tools/comic-kit.js
// Reader gets: with one fact in one place you change a name once, a host can exist without a home, and closing a home deletes no host.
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
const tick=(x,y)=>{line(x,y,x+22,y+26,{strokeWidth:5});line(x+22,y+26,x+68,y-34,{strokeWidth:5});};

cCaption('the same three changes, on the tidy tables.',150,{size:64,maxW:1450});
text('hosts',60,330,56,'start');text('the same made-up day',1000,330,40,'end',GREY);
const t=nt(60,360,[['host_id',225,'end'],['host_name',395],['joined_on',320]],[['4',['Quang Van Bui','Quang Bui'],'2019-09-14'],['10','Duc Mai','2019-10-08'],['11','Lam Vo','2020-07-01']],{size:54,hh:90,pad:60,hi:[0,1]});
line(293,t.ys[0]+30+70+35,553,t.ys[0]+30+70+28,{strokeWidth:5});
[[['one name,','one change'],t.ys[0]+t.hs[0]/2],[['two homes gone,','still a host'],t.ys[1]+t.hs[1]/2],[['no home yet,','already a host'],t.ys[2]+t.hs[2]/2]].forEach(([a,y])=>{tick(1025,y+4);lines(a,1115,y-8,40,52);});
text('and 8 more hosts',60,t.b+60,40,'start',GREY);
const gy=1860,s=0.78,head=gy-790*s;
person(1080,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('one row. now there is no second one to miss.',480,1420,{to:[985,head+60],size:54,maxW:520});
cLabel('hoa',1080+75*s,gy-200*s);
signature();
