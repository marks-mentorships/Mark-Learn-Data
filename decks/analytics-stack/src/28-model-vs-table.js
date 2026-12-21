// size: 2000x1125
// out: decks/analytics-stack/images/28-model-vs-table.png
// Reader gets: a model is a query over a physical table plus extra meaning (description, relationship, custom fields), so the model can say more than the table does.
const grid=(x,y,cw,rh,head,rows,o={})=>{const w=cw.reduce((a,b)=>a+b,0),n=rows.length+1,c=o.color||INK,sz=o.size||38;
  rect(x,y,w,rh*n,{stroke:c});line(x,y+rh,x+w,y+rh,{stroke:c,strokeWidth:2.6});
  for(let j=2;j<n;j++)line(x,y+rh*j,x+w,y+rh*j,{stroke:c,strokeWidth:1.8});
  let cx=x;cw.forEach((cwi,i)=>{if(i)line(cx,y,cx,y+rh*n,{stroke:c,strokeWidth:2});
    text(head[i],cx+cwi/2,y+rh*.68,sz,'middle',GREY);
    rows.forEach((r,j)=>text(r[i],cx+cwi/2,y+rh*(j+1)+rh*.68,sz,'middle',c));cx+=cwi;});};
text('a model is not a table',1000,115,80);
// left: the physical table
text('physical table',545,205,40,'middle',GREY);
text('homestay.bookings',545,265,46);
grid(10,300,[56,195,128,170,130,125,265],80,['id','listing_id','adults','children','babies','nights','state'],
  [['1','7','2','1','0','3','checked_out'],['2','9','1','0','0','2','cancelled']]);
// left: what you read through the model
arrow([[545,560],[553,610],[545,660]],{strokeWidth:2.6});
text('via the model',585,625,38,'start');
grid(220,690,[80,280,290],80,['id','total_guests','nights_stayed'],[['1','3','3'],['2','1','0']]);
// right: the model
text('model',1530,205,40,'middle',GREY);
text('homestay_bookings',1530,265,46);
highlight(1122,705,816,255);                       // the custom fields
rect(1110,300,840,690,{strokeWidth:3.2});
text('select * from homestay.bookings',1140,370,40,'start');
line(1110,405,1950,405,{strokeWidth:2});
text('description: one row per booking',1140,470,38,'start');
text('relationship: listing_id -> homestay_listings',1140,540,38,'start');
line(1110,590,1950,590,{strokeWidth:2});
text('custom fields',1140,650,38,'start',GREY);
text('total_guests = adults + children + babies',1140,770,40,'start');
lines(["nights_stayed = if state = 'checked_out'",'   then nights else 0'],1140,860,40,60,'start');
signature();
