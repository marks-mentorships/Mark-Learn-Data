// size: 1500x2000
// out: comics/sql/images/2-06-count-some-rows.png
// kit: tools/comic-kit.js
// Reader gets: CASE inside SUM counts only some rows of a group, so the total stays next to the part.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('bao asks how often guests cancel. an needs two counts from the same pile.',150,{size:62,maxW:1200});
frame(40,310,920,540,'editor','query.sql');
lines(['SELECT listing_id,','       COUNT(*) AS bookings,',"       SUM(CASE WHEN status = 'cancelled'",'                THEN 1 ELSE 0 END) AS cancelled','FROM bookings','WHERE listing_id IN (2, 6)','GROUP BY listing_id','ORDER BY listing_id;'],70,430,38,50);
highlight(742,998,54,52);
tbl(80,890,[260,220,240],54,[['listing_id','bookings','cancelled'],['2','10','0'],['6','7','3']],['r','r','r']);
text('listing 6',1220,340,40,'middle',GREY);text('Riverside Apartment',1220,390,42);
['1','1','1','0','0','0','0'].forEach((v,i)=>{const y=420+i*68;rect(1050,y,340,58,{strokeWidth:2.6});
  if(v==='1')text('cancelled',1075,y+42,38,'start');text(v,1360,y+43,42,'end');});
text('3 of 7 = 42.9%',1220,960,48);
rect(150,1070,1010,130,{stroke:GREY,strokeWidth:2.6});
text("WHERE status = 'cancelled' first?",690,1125,40,'middle',GREY);text('then every booking left is cancelled: 100%',690,1175,40,'middle',GREY);
line(175,1110,215,1160);line(215,1110,175,1160);
const gy=1895,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1}); person(1240,gy,{s,mood:'happy',look:-1});
text('bao',370,1825,44);text('an',1110,1825,44);
cBubble('what goes wrong at the Riverside Apartment?',430,1345,{to:[245,head],size:44,maxW:560});
cBubble('3 of 7 bookings were cancelled.',1070,1345,{to:[1225,head],size:46,maxW:380});
signature();
