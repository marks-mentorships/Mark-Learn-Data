// size: 1500x2000
// out: comics/dbt/images/2-08-a-test-stops-it.png
// kit: tools/comic-kit.js
// Reader gets: when a test fails during `dbt build`, dbt skips every model after it, so the bad row never reaches the dashboard.
const dTbl=(x,y,ws,rows,sz=40,rh=62)=>{const tw=ws.reduce((a,b)=>a+b,0),th=rows.length*rh;rect(x,y,tw,th,{strokeWidth:2.8});
  rows.slice(1).forEach((r,i)=>line(x,y+(i+1)*rh,x+tw,y+(i+1)*rh,{strokeWidth:i?1.6:2.6,stroke:i?GREY:INK}));
  let cx=x;ws.forEach((w,j)=>{if(j)line(cx,y,cx,y+th,{strokeWidth:2});rows.forEach((r,i)=>text(r[j],cx+w/2,y+i*rh+rh/2+sz*0.33,sz));cx+=w;});};
cCaption('someone on the sales team types “payed”. the next build says no.',130,{size:62,maxW:1200});
dTbl(90,310,[240,200],[['booking_id','status'],['46','payed']],44,80);
ell(430,430,170,72,{stroke:BLUE,strokeWidth:4});
lines(['values: [pending, paid, completed,','         cancelled, refunded]'],600,375,40,58);
frame(80,560,1340,500,'terminal');
highlight(108,890,636,58);
lines(['$ dbt build --select stg__bookings+','OK created sql view model main.stg__bookings','FAIL 1 accepted_values_stg__bookings_status','SKIP relation main.fct_bookings'],120,705,42,74);
text('Done. PASS=4 WARN=0 ERROR=1 SKIP=5 NO-OP=0 TOTAL=10',120,1015,40,'start');
const gy=1890,s=0.5,head=gy-790*s;
person(280,gy,{s,pose:'think',mood:'unsure',look:1});
person(1200,gy,{s,pose:'rest',mood:'neutral',look:-1});
cLabel('bao',280-70*s,gy-380*s,{side:'left'}); cLabel('an',1200+70*s,gy-380*s);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('one typo! does linh see a wrong number now?',390,1250,{to:[285,head],size:46,maxW:460});
cBubble('no. dbt stopped before it touched her table.',1090,1250,{to:[1195,head],size:46,maxW:460});
signature();
