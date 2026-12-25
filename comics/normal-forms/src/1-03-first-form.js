// size: 1500x2000
// out: comics/normal-forms/images/1-03-first-form.png
// kit: tools/comic-kit.js
// Reader gets: first normal form (1NF) means one value per cell, so a home with three hosts becomes three rows.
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
cCaption('step one: only one value in each cell.',150,{size:64,maxW:1400});
highlight(524,384,282,162);
nt(60,300,[['listing_id',195,'end'],['title',265],['hosts',305],['joined_on',240]],[['14','Sunrise Suite',['Quang Bui 50,','Nga Ho 30,','Duc Mai 20'],['2019-09-14,','2019-10-04,','2019-10-08']]]);
lines(['three hosts','packed in','one cell'],1110,420,44,58);
arrow([[655,580],[658,630],[655,690]],{stroke:BLUE,strokeWidth:7});
text('first normal form, 1NF',720,650,46,'start');
nt(60,720,[['listing_id',195,'end'],['title',285],['host',225],['share_pct',205,'end'],['joined_on',245]],[
  ['14','Sunrise Suite','Quang Bui','50','2019-09-14'],['14','Sunrise Suite','Nga Ho','30','2019-10-04'],['14','Sunrise Suite','Duc Mai','20','2019-10-08']]);
text('all 24 homes: 24 rows become 30',1215,1058,40,'end',GREY);
const gy=1860,s=0.57,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1160,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('good. now i can add up the shares.',430,1215,{to:[235,head-6],size:48,maxW:460});
cBubble('but now Sunrise Suite is written three times.',760,1580,{to:[1090,head+75],size:48,maxW:440});
cLabel('tuan, engineer',230+75*s,gy-120*s);cLabel('an',1160+75*s,gy-200*s);
signature();
