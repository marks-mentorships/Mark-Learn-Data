// size: 1500x2000
// out: comics/analytics-stack/images/3-05-lineage.png
// kit: tools/comic-kit.js
// Reader gets: models can be built on other models (lineage), and a model saved as a table rebuilds everything upstream of it first, so numbers line up.
cCaption('models can read from other models.\nthat chain is called lineage.',150,{size:64});
rect(80,360,500,110,{strokeWidth:3});text('homestay_bookings',330,430,44);
rect(920,360,500,110,{strokeWidth:3});text('homestay_listings',1170,430,44);
text('raw tables',750,425,40,'middle',GREY);
arrow([[330,476],[400,520],[560,558]],{strokeWidth:2.8});
arrow([[1170,476],[1100,520],[940,558]],{strokeWidth:2.8});
highlight(430,545,640,250);
rect(450,560,600,220,{strokeWidth:3.2});
text('bookings_revenue',750,632,50);text('gmv',750,698,42,'middle',GREY);text('host_revenue',750,752,42,'middle',GREY);
// downstream model
arrow([[960,786],[1040,850],[1110,915]],{strokeWidth:2.8});
rect(900,922,520,170,{strokeWidth:3});text('bookings_profit',1160,996,48);text('profit',1160,1058,42,'middle',GREY);
// saved as a real table, refreshed every morning
arrow([[540,786],[450,850],[370,915]],{strokeWidth:2.8});
cyl(160,922,260,230);text('real table',290,1070,42);
text('refreshed daily at',450,1030,40,'start');
text('7am',470,1110,60,'start');ell(530,1090,180,92,{stroke:BLUE,strokeWidth:3.2});
// upstream is rebuilt first
arrow([[150,1040],[40,760],[120,480]],{stroke:GREY,strokeWidth:2.6});
text('upstream models',100,650,40,'start',GREY);text('rebuilt first',100,700,40,'start',GREY);
const gy=1870,s=0.56,head=gy-790*s;
person(220,gy,{s,pose:'think',mood:'unsure',look:1});
person(1280,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('7am every day? what if bookings isn\u2019t fresh yet?',640,1308,{to:[225,head-6],size:44,maxW:420});
cBubble('upstream models rebuild first, so the numbers line up.',900,1700,{to:[1275,head-6],size:44,maxW:460});
cLabel('tuan',170,1700,{side:'left'});cLabel('an',1330,1700);
signature();
