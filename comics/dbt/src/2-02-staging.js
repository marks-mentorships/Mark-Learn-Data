// size: 1500x2000
// out: comics/dbt/images/2-02-staging.png
// kit: tools/comic-kit.js
// Reader gets: each raw table gets one staging model that only renames and converts columns, for example cents into dollars.
const dTbl=(x,y,ws,rows,sz=40,rh=62)=>{const tw=ws.reduce((a,b)=>a+b,0),th=rows.length*rh;rect(x,y,tw,th,{strokeWidth:2.8});
  rows.slice(1).forEach((r,i)=>line(x,y+(i+1)*rh,x+tw,y+(i+1)*rh,{strokeWidth:i?1.6:2.6,stroke:i?GREY:INK}));
  let cx=x;ws.forEach((w,j)=>{if(j)line(cx,y,cx,y+th,{strokeWidth:2});rows.forEach((r,i)=>text(r[j],cx+w/2,y+i*rh+rh/2+sz*0.33,sz));cx+=w;});};
cCaption('one staging model per raw table. rename, convert, nothing else.',130,{size:62,maxW:1200});
frame(80,270,1340,500,'editor','stg__payments.sql');
highlight(180,612,545,58);
lines(['select','    id as payment_id,','    booking_id,','    payment_method,','    amount / 100.0 as amount',"from {{ source('payment_company', 'raw_payments') }}"],120,410,44,62);
text('before',330,850,42,'middle',GREY); dTbl(150,875,[150,210],[['id','amount'],['102','1500'],['103','3000']]);
text('after',1120,850,42,'middle',GREY); dTbl(850,875,[320,210],[['payment_id','amount'],['102','15'],['103','30']]);
arrow([[540,968],[680,955],[820,968]],{stroke:BLUE,strokeWidth:4});
lines(['in chapter 1: one source, called raw','now source homestay_app: raw_users, raw_bookings','and source payment_company: raw_payments'],1420,1160,40,60,'end',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(280,gy,{s,pose:'rest',mood:'happy',look:1});
cLabel('an',280-70*s,gy-380*s,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('cents become dollars once, here. nobody has to remember it again.',900,1500,{to:[320,head],size:46,maxW:620});
signature();
