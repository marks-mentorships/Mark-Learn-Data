// size: 1500x2000
// out: comics/analytics-stack/images/2-06-why-a-warehouse.png
// kit: tools/comic-kit.js
// Reader gets: a warehouse joins data from different systems that mean nothing alone, and it keeps heavy queries off the app db.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('linh asks why they need a warehouse. an draws a restaurant example.',150,{size:62});
// whiteboard
rect(70,295,1360,750,{strokeWidth:3});
text('reason 1: join different systems',110,350,40,'start',GREY);
const rh=52;
highlight(880,470+2*rh,480,rh);                      // the 12:00 row of the joined result
text('pos_sales',110,415,44,'start');
tbl(110,432,[140,170],rh,[['hour','sales'],['11:00','42'],['12:00','96'],['13:00','70']]);
text('from the POS system',110,680,38,'start',GREY);
text('staff_shifts',110,750,44,'start');
tbl(110,767,[140,170],rh,[['hour','staff_on'],['11:00','3'],['12:00','3'],['13:00','5']]);
text('from the HR system',110,1015,38,'start',GREY);
cyl(520,610,190,210); text('warehouse',615,870,40); text('join on hour',615,580,38,'middle',GREY);
arrow([[430,560],[480,600],[515,650]],{strokeWidth:2.8});
arrow([[430,890],[480,850],[515,790]],{strokeWidth:2.8});
arrow([[720,670],[790,610],[870,580]],{strokeWidth:2.8});
text('sales_per_staff',890,450,44,'start');
tbl(890,470,[150,310],rh,[['hour','sales_per_staff'],['11:00','14'],['12:00','32'],['13:00','14']]);
text('96 / 3 = 32',1045,760,40,'middle',GREY);
text('12:00 is short-staffed',900,880,44,'start');
arrow([[880,860],[845,740],[872,598]],{stroke:BLUE,strokeWidth:3.2});
const gy=1880,s=0.58,head=gy-790*s;
person(230,gy,{s,pose:'rest',mood:'unsure',look:1});
person(700,gy,{s,pose:'rest',mood:'happy',look:1});
person(1220,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',190,gy-220,{side:'left'}); cLabel('tuan',745,gy-220); cLabel('an',1265,gy-220);
cBubble('reason 2: my app db stays fast.',450,1190,{to:[690,head],size:44,maxW:380});
cBubble('only the join shows lunch is short-staffed.',1080,1190,{to:[1215,head],size:44,maxW:560});
signature();
