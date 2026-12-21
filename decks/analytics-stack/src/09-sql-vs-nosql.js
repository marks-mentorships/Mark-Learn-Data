// size: 2000x1125
// out: decks/analytics-stack/images/09-sql-vs-nosql.png
// Reader gets: a NoSQL app stores the same booking as a nested document; BI tools speak SQL, so copy the data into a SQL warehouse instead of querying the app db.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
const bars=(x,base,hs)=>{line(x-20,base,x+hs.length*70,base,{strokeWidth:2.4});hs.forEach((h,i)=>rect(x+i*70,base-h,46,h,{fill:'#999',fillStyle:'hachure',hachureGap:8,strokeWidth:2.4}));};
text('sql vs nosql: what if the app isn\u2019t sql?',1000,115,80);
// row 1 : the same booking, two shapes
text('sql db',80,240,56,'start');text('postgres, mysql',290,240,38,'start',GREY);
tbl(80,300,[90,150,190,250],64,[['id','user_id','listing_id','created_at'],['44','5','2','2020-01-04']]);
text('a row: fixed columns',80,500,40,'start',GREY);
text('nosql db',1080,240,56,'start');text('mongodb, cassandra',1330,240,38,'start',GREY);
rect(1080,280,720,230,{strokeWidth:2.6});
lines(['{ _id: 44, listing: 2,','  user: { id: 5, name: "an" },','  created: "2020-01-04" }'],1110,345,40,64);
text('a document: nested, can differ',1080,560,40,'start',GREY);
line(60,610,1940,610,{strokeWidth:2,stroke:GREY});
// row 2 : analytics on a nosql app
cyl(120,760,220,200);text('app db',230,880,40);text('nosql',230,1010,40,'middle',GREY);
const ty=frame(1400,690,440,300,'browser');bars(1500,ty+200,[60,120,90,150]);
text('BI tool',1620,1045,40);
// the direct route fails
curve([[1390,770],[900,672],[345,800]],{strokeWidth:2.6,stroke:GREY});
line(872,645,928,701,{strokeWidth:4});line(928,645,872,701,{strokeWidth:4});
text('BI tools speak sql',900,765,40);
// the fix: load into a sql warehouse
highlight(735,800,290,215);
cyl(760,820,240,190);text('sql',880,935,44);text('warehouse',880,1060,40);
arrow([[355,900],[550,880],[740,915]],{stroke:BLUE,strokeWidth:3.4});text('copy',550,850,40);
arrow([[1015,915],[1210,880],[1390,860]],{strokeWidth:3});text('sql',1210,840,40);
signature();
