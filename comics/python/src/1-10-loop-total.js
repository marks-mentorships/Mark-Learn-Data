// size: 1500x2000
// out: comics/python/images/1-10-loop-total.png
// kit: tools/comic-kit.js
// Reader gets: a loop runs the same lines for every row, and a total that starts at 0 before the loop adds up only the rows you want.
const pyl=(a,x,y,sz,lh,c=INK)=>a.forEach((s,i)=>{const n=s.match(/^ */)[0].length;text(s.slice(n),x+n*18,y+i*lh,sz,'start',c);});

cCaption('four bookings, one total. only confirmed ones count.',150,{size:64,maxW:1150});
frame(100,290,1040,400,'editor');
pyl(['total = 0','for booking in bookings:','    if booking["status"] == "confirmed":','        total = total + booking["amount_vnd"]','print(total)'],145,420,42,58);
frame(1170,290,230,180,'terminal');text('2890000',1285,425,46);
text('before the loop, not inside it',380,420,38,'start',GREY);line(370,408,330,408,{stroke:GREY,strokeWidth:2});
highlight(1108,1078,212,58);
const CX=[130,410,720,1120];
['booking_id','status','amount_vnd','total after'].forEach((c,j)=>text(c,CX[j],790,44,'start'));
line(110,815,1390,815,{strokeWidth:2.6});
[['B0005','confirmed','1230000','1230000',INK],['B0007','pending','4150000','1230000',GREY],['B0008','cancelled','1660000','1230000',GREY],['B0009','confirmed','1660000','2890000',INK]].forEach((r,i)=>r.slice(0,4).forEach((c,j)=>text(c,CX[j],890+i*76,44,'start',r[4])));
const gy=1890,s=0.47,head=gy-790*s;
person(340,gy,{s,mood:'happy',look:1});person(1130,gy,{s,look:-1});
text('an',340,gy+75,48);text('bao',1130,gy+75,48);
cBubble('it is SUM with a WHERE. i just see every step.',400,1295,{to:[345,head],size:44,maxW:530});
cBubble('the pending one may still pay.',1070,1295,{to:[1125,head],size:44,maxW:530});
signature();
