// size: 1500x2000
// out: comics/data-modeling/images/3-07-the-right-version.png
// kit: tools/comic-kit.js
// Reader gets: a point-in-time join gives each booking the version that was valid on the day it was booked, and you store that key in the fact.
cCaption('each booking now looks for the version of its own day.',130,{size:62});
text('listing 8, Train Street Flat',1000,310,42,'middle',GREY);
highlight(522,602,476,118);
[[80,520,'key 13','600,000'],[520,1000,'key 14','700,000'],[1000,1420,'key 15','900,000']].forEach(([a,b,k,p])=>{
  rect(a,610,b-a,100,{strokeWidth:3,roughness:0.8});text(k,(a+b)/2+20,652,40);text(p,(a+b)/2+20,697,40);});
text('2019-10-26',80,760,38,'start');text('2020-02-01',520,760,38);text('2020-05-20',1000,760,38);text('9999-12-31',1420,760,38,'end');
const pin=(x,ly,id,d,c=INK)=>{line(x,ly+66,x,610,{stroke:c,strokeWidth:c===INK?3:5,roughness:0.6});
  ell(x,ly+66,30,30,{stroke:c,fill:c,fillStyle:'solid',strokeWidth:3});text(id,x,ly-10,40);text(d,x,ly+34,38,'middle',GREY);};
pin(394,470,'booking 43','2020-01-04');pin(520,370,'booking 87','2020-02-01',BLUE);pin(1070,470,'booking 328','2020-05-22');
[[300,'booking 43','5 x 600,000','= 3,000,000'],[750,'booking 87','2 x 700,000','= 1,400,000'],[1200,'booking 328','3 x 900,000','= 2,700,000']]
  .forEach(([x,id,p,q])=>{text(id,x,825,38,'middle',GREY);text(p,x,872,40);text(q,x,919,40);});
const y=frame(90,950,1320,490,'editor');
lines(["SELECT b.id AS booking_id, h.listing_key","FROM app.bookings b","JOIN dim_listing_history h","  ON  h.listing_id = b.listing_id",
  "  AND b.created_at::DATE >= h.valid_from","  AND b.created_at::DATE <  h.valid_to","WHERE b.id IN (43, 87, 328)","ORDER BY b.id;"],130,y+50,38,49);
text('do it once while loading. fct_bookings keeps the listing_key.',750,1495,40,'middle',GREY);
const gy=1900,s=0.48,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});
cBubble('nights times that day\u2019s price gives the exact amount. it fits.',850,1690,{to:[240,head-6],size:48,maxW:620});
cLabel('an',260,1760);
signature();
