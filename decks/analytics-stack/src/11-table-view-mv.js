// size: 2000x1125
// out: decks/analytics-stack/images/11-table-view-mv.png
// Reader gets: a table stores rows, a view stores only a query it re-runs on every read, a materialized view stores the query's result and refreshes it on a schedule.
const grid=(x,y,cw,rh,head,rows,o={})=>{const w=cw.reduce((a,b)=>a+b,0),n=rows.length+1,c=o.color||INK,sz=o.size||38;
  rect(x,y,w,rh*n,{stroke:c});line(x,y+rh,x+w,y+rh,{stroke:c,strokeWidth:2.6});
  for(let j=2;j<n;j++)line(x,y+rh*j,x+w,y+rh*j,{stroke:c,strokeWidth:1.8});
  let cx=x;cw.forEach((cwi,i)=>{if(i)line(cx,y,cx,y+rh*n,{stroke:c,strokeWidth:2});
    text(head[i],cx+cwi/2,y+rh*.68,sz,'middle',GREY);
    rows.forEach((r,j)=>text(r[i],cx+cwi/2,y+rh*(j+1)+rh*.68,sz,'middle',c));cx+=cwi;});};
text('table, view, materialized view',1000,115,80);
const cx=[340,1000,1660];
line(670,190,670,1010,{stroke:GREY,strokeWidth:2});line(1330,190,1330,1010,{stroke:GREY,strokeWidth:2});
['table','view','materialized view'].forEach((n,i)=>text(n,cx[i],245,60));
['stores the rows','stores the query','stores the result'].forEach((n,i)=>text(n,cx[i],300,40,'middle',GREY));
highlight(1400,555,520,275);                       // the stored result
// table
grid(140,360,[100,300],80,['id','state'],[['1','checked_out'],['2','cancelled'],['3','checked_out']]);
cyl(250,740,180,150); text('on disk',340,945,40);
// view + materialized view
[1,2].forEach(i=>{const x=cx[i];
  rect(x-290,340,580,135);lines(["select * from bookings","where state = 'checked_out'"],x-265,395,38,52);
  arrow([[x,480],[x+8,520],[x,560]],{stroke:i===2?BLUE:INK});
  text(i===1?'on every read':'every night',x+35,535,38,'start');
  grid(x-200,580,[100,300],80,['id','state'],[['1','checked_out'],['3','checked_out']],{color:i===1?GREY:INK});
  text(i===1?'not saved':'saved copy',x,872,38,'middle',GREY);});
lines(['always fresh','can be slow'],1000,945,40,55,'middle');
lines(['fast reads','can be stale'],1660,945,40,55,'middle');
signature();
