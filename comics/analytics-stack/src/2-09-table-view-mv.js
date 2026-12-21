// size: 1500x2000
// out: comics/analytics-stack/images/2-09-table-view-mv.png
// kit: tools/comic-kit.js
// Reader gets: a table stores rows, a view stores only the query and re-runs it on every read, a materialized view stores the result and refreshes it on a schedule.
const grid=(x,y,cw,rh,head,rows,c=INK)=>{const w=cw.reduce((a,b)=>a+b,0),n=rows.length+1;
  rect(x,y,w,rh*n,{stroke:c});line(x,y+rh,x+w,y+rh,{stroke:c,strokeWidth:2.6});
  for(let j=2;j<n;j++)line(x,y+rh*j,x+w,y+rh*j,{stroke:c,strokeWidth:1.8});
  let cx=x;cw.forEach((k,i)=>{if(i)line(cx,y,cx,y+rh*n,{stroke:c,strokeWidth:2});
    text(head[i],cx+k/2,y+rh*.68,38,'middle',GREY);
    rows.forEach((r,j)=>text(r[i],cx+k/2,y+rh*(j+1)+rh*.68,38,'middle',c));cx+=k;});};
cCaption('an can save a SELECT three ways. linh only wants to know which is fastest.',150,{size:62});
const C=[260,750,1240];
line(505,310,505,1080,{stroke:GREY,strokeWidth:2}); line(995,310,995,1080,{stroke:GREY,strokeWidth:2});
['table','view','materialized view'].forEach((n,i)=>text(n,C[i],355,48));
['stores the rows','stores the query','stores the result'].forEach((n,i)=>text(n,C[i],405,38,'middle',GREY));
highlight(1060,680,370,222);                          // the saved result
// table
grid(90,450,[80,260],66,['id','state'],[['1','checked_out'],['2','cancelled'],['3','checked_out']]);
cyl(180,770,160,130); text('on disk',C[0],955,40);
// view and materialized view
[1,2].forEach(i=>{const x=C[i];
  rect(x-228,440,452,165);
  ['select * from bookings','where state =',"'checked_out'"].forEach((s,j)=>text(s,x-212,490+j*46,38,'start'));
  arrow([[x-150,615],[x-142,645],[x-150,678]],{strokeWidth:2.8,stroke:i===2?BLUE:INK});
  text(i===1?'on every read':'every night',x-125,660,38,'start');
  grid(x-170,690,[80,260],66,['id','state'],[['1','checked_out'],['3','checked_out']],i===1?GREY:INK);
  text(i===1?'not saved':'saved copy',x,945,38,'middle',GREY);});
['always fresh','can be slow'].forEach((s,j)=>text(s,C[1],1005+j*50,40));
['fast reads','can be stale'].forEach((s,j)=>text(s,C[2],1005+j*50,40));
const gy=1890,s=0.58,head=gy-790*s;
person(300,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1200,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('linh',255,gy-220,{side:'left'}); cLabel('an',1245,gy-220);
cBubble('which one does my dashboard read?',390,1210,{to:[310,head],size:44,maxW:420});
cBubble('the saved copy: fast, but from last night.',1080,1210,{to:[1190,head],size:44,maxW:520});
signature();
