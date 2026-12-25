// size: 1500x2000
// out: comics/normal-forms/images/1-05-second-form.png
// kit: tools/comic-kit.js
// Reader gets: second normal form (2NF) means every column needs the whole key, so the title and the joining date move to tables of their own.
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
cCaption('step two: every column needs the whole key.',140,{size:64,maxW:1450});
const bx=(s,x,y,w)=>{rect(x,y,w,80,{strokeWidth:3});text(s,x+w/2,y+54,44);};
text('the key',735,265,42,'middle',GREY);
highlight(533,284,404,90);
bx('listing_id',535,290,220);bx('host_id',755,290,180);
bx('title',70,290,160);bx('host_name',1180,240,270);bx('joined_on',1180,345,270);bx('share_pct',610,505,250);
arrow([[240,330],[380,322],[525,330]],{strokeWidth:3});text('home only',380,300,40);
arrow([[1170,280],[1060,305],[945,322]],{strokeWidth:3});arrow([[1170,385],[1060,365],[945,340]],{strokeWidth:3});text('host only',1065,430,40);
arrow([[680,495],[660,440],[645,382]],{strokeWidth:3});arrow([[790,495],[815,440],[835,382]],{strokeWidth:3});text('needs both',885,560,40,'start');
const nm=(n,x,y)=>text(n,x,y,46,'start');
lines(['second normal form,','2NF'],60,500,46,58);
nm('listings',60,700);
nt(60,720,[['listing_id',195,'end'],['title',305]],[['9','Beach Cabin'],['10','Lantern House'],['14','Sunrise Suite'],['24','Blue Door']]);
text('city and region stay here for now',60,1135,38,'start',GREY);
nm('hosts',790,700);
nt(790,720,[['host_id',175,'end'],['host_name',245],['joined_on',235]],[['4','Quang Bui','2019-09-14'],['8','Hieu Ly','2019-09-30'],['9','Nga Ho','2019-10-04'],['10','Duc Mai','2019-10-08']]);
nm('listing_hosts',290,1235);
nt(290,1255,[['listing_id',195,'end'],['host_id',175,'end'],['share_pct',220,'end']],[['14','4','50'],['14','9','30'],['14','10','20']]);
lines(['only the rows','of home 14'],905,1370,38,50,'start',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(1230,gy,{s,mood:'happy',look:-1});
cBubble('is your key only one column? then skip this step.',620,1735,{to:[1165,head+60],size:46,maxW:520});
cLabel('tuan',1230+75*s,gy-200*s);
signature();
