// size: 1500x2000
// out: comics/index-vs-partition/images/1-06-cut-by-day.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: a partition cuts the table by a column you choose, so a question about one day opens one piece (partition pruning).
cCaption('in BigQuery, tuan can choose the cut.\none drawer for each day.',150,{size:64,maxW:1440});
frame(70,300,1360,150,'editor');text('PARTITION BY DATE(created_at)',110,425,46,'start');
cabinet(70,520,480,960,1,6,{open:[2],gap:26,size:48,labels:['feb 9','feb 10','feb 11','feb 12','feb 13','feb 14']});
arrow([[560,765],[600,762],[630,752],[668,745]],{strokeWidth:4});
const tx=680,ty=520,rh=78;
rect(tx,ty,750,rh*9,{strokeWidth:3});line(tx,ty+rh,tx+750,ty+rh,{strokeWidth:2.4});line(tx,ty+rh*8,tx+750,ty+rh*8,{strokeWidth:2.4});
const c3=[tx+130,tx+370,tx+720];
['id','user_id','amount_vnd'].forEach((h,i)=>text(h,c3[i],ty+52,42,'end',GREY));
[[103,4,'2,000,000'],[104,38,'2,800,000'],[105,11,'1,350,000'],[106,11,'2,000,000'],[107,50,'1,300,000'],[108,10,'1,350,000'],[109,18,'1,950,000']].forEach((r,j)=>
  r.forEach((v,i)=>text(String(v),c3[i],ty+rh*(j+1)+54,46,'end')));
highlight(tx+425,ty+rh*8+7,312,64);
text('february 10',tx+30,ty+rh*8+55,46,'start');text('12,750,000',c3[2],ty+rh*8+55,50,'end');
const gy=1905,s=0.68,head=gy-790*s;
person(720,gy,{s,mood:'happy',look:1});cLabel('an',765,1850);
cBubble('one question about one day. the other drawers stay shut.',1135,1455,{to:[765,head+40],size:46,maxW:440});
text('7 bookings in this one.',80,1620,40,'start',GREY);text('a real drawer holds more.',80,1672,40,'start',GREY);
signature();
