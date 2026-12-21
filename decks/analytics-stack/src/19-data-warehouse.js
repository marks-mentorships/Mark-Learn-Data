// size: 2000x1125
// out: decks/analytics-stack/images/19-data-warehouse.png
// Reader gets: a warehouse joins data from different systems (sales from the POS system + staffing from the HR system) and takes the heavy analysis off the app's database.
text('the data warehouse: why have one',1000,115,80);
const tbl=(x,y,cw,head,rows,rh=70)=>{const w=cw.reduce((a,b)=>a+b,0);rect(x,y,w,rh*(rows.length+1));line(x+8,y+rh,x+w-8,y+rh,{strokeWidth:2.4});
  let cx=x;cw.forEach((c,j)=>{if(j)line(cx,y+8,cx,y+rh*(rows.length+1)-8,{strokeWidth:1.6,stroke:GREY});
    text(head[j],cx+18,y+rh-20,38,'start',GREY);rows.forEach((r,i)=>text(r[j],cx+18,y+rh*(i+2)-20,40,'start'));cx+=c;});return w;};
text('reason 1: join different systems',60,215,42,'start',GREY);
// violet under the 12:00 row of the joined result
highlight(965,450,540,72);
// sources
text('pos_sales',60,290,50,'start');text('from the POS system',60,636,38,'start',GREY);
tbl(60,310,[170,250],['hour','sales'],[['11:00','42'],['12:00','96'],['13:00','70']]);
text('staff_shifts',60,722,50,'start');text('from the HR system',60,1068,38,'start',GREY);
tbl(60,742,[170,250],['hour','staff_on'],[['11:00','3'],['12:00','3'],['13:00','5']]);
// into the warehouse
arrow([[495,450],[540,470],[590,500]],{strokeWidth:2.8});
arrow([[495,880],[545,760],[600,650]],{strokeWidth:2.8});
cyl(610,440,230,250);
text('warehouse',740,760,50);
text('heavy queries',740,812,40,'middle',GREY);text('run here',740,860,40,'middle',GREY);
text('join on hour',725,400,40,'middle',GREY);
// joined result
arrow([[855,540],[900,500],[955,480]],{strokeWidth:2.8});
text('sales_per_staff, joined',980,290,50,'start');
tbl(980,310,[170,330],['hour','sales_per_staff'],[['11:00','14'],['12:00','32'],['13:00','14']]);
text('12:00 is',1630,478,46,'start');
text('short-staffed',1630,532,46,'start');
arrow([[1615,495],[1570,505],[1520,490]],{strokeWidth:3,stroke:BLUE});
// reason 2
text('reason 2: keep the app fast',980,640,42,'start',GREY);
cyl(1000,700,170,230);
text('app db:',1210,800,50,'start');
text('untouched',1210,858,50,'start');
text('sales / staff = 96 / 3 = 32',980,1040,40,'start',GREY);
signature();
