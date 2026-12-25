// size: 1500x2000
// out: comics/normal-forms/images/1-02-three-ways-it-breaks.png
// kit: tools/comic-kit.js
// Reader gets: when facts are copied or packed together, a change, a new row and a delete each go wrong: the update, insert and delete anomaly.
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
cCaption('what if three things change on one day?',140,{size:64,maxW:1400});
text('a made-up day, and only the cells that matter',W/2,210,40,'middle',GREY);
[[260,340],[620,270],[910,340]].forEach(([y,h])=>rect(50,y,1400,h,{strokeWidth:3}));
const nm=(a,b,y)=>{lines(a,85,y,48,60);text(b,85,y+a.length*60+5,38,'start',GREY);};
nm(['one host has','a new name'],'update anomaly',370);
nm(['a new host,','no home yet'],'insert anomaly',710);
nm(['two homes','close'],'delete anomaly',1020);
nt(430,285,[['title',290],['host',310]],[['Beach Cabin','Quang Van Bui'],['Sunrise Suite','Quang Van Bui'],['Blue Door','Quang Bui']],{hi:[2,1],hw:215});
lines(['one row','was missed'],1090,515,44,54);
nt(430,645,[['listing_id',195,'end'],['title',150],['host',200],['joined_on',240]],[['NULL','NULL','Lam Vo','2020-07-01']]);
text('a row for a home, without a home',430,845,44,'start');
const c=nt(430,935,[['title',315],['host',210],['joined_on',240]],[['Lantern House','Duc Mai','2019-10-08'],['Sunrise Suite','Duc Mai','2019-10-08']]);
c.ys.forEach(y=>line(436,y+38,c.r-8,y+32,{strokeWidth:4}));
lines(['the joining date of Duc Mai is gone too'],430,1210,44,54);
const gy=1870,s=0.62,head=gy-790*s;
person(330,gy,{s,mood:'unsure',look:1});
cBubble('the sheet has two names now. which one is right?',870,1490,{to:[395,head+75],size:50,maxW:520});
cLabel('hoa',330+75*s,gy-200*s);
signature();
