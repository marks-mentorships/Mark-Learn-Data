// size: 2000x1125
// out: decks/analytics-stack/images/20-data-lake.png
// Reader gets: a data lake is a cheap bucket that stores raw files as-is; the warehouse tables come later, when needed.
text('the data lake: a raw dump',1000,115,80);
// sources
cyl(70,290,200,130);
text('app db',170,470,44);
rect(60,560,220,100);text('website',170,625,44);
rect(60,760,220,100);text('ads',170,825,44);
// bucket: open box, no lid
line(590,350,630,800,{strokeWidth:3.4});line(1150,350,1110,800,{strokeWidth:3.4});
curve([[630,800],[870,825],[1110,800]],{strokeWidth:3.4});
ell(870,350,560,60,{strokeWidth:3});
['orders_2020-01-04.csv','events.json','ads_export.csv'].forEach((f,i)=>{rect(650,430+i*120,440,84,{strokeWidth:2.6,fill:'#fff',fillStyle:'solid'});text(f,870,487+i*120,38);});
text('bucket',870,900,56);
text('cheap, any format',870,255,46,'middle',GREY);
// sources -> bucket
arrow([[285,370],[400,400],[575,440]],{strokeWidth:2.8});
arrow([[285,610],[400,600],[575,590]],{strokeWidth:2.8});
arrow([[285,810],[400,760],[575,720]],{strokeWidth:2.8});
text('as-is,',430,880,42,'middle');
text('any format',430,930,42,'middle');
// bucket -> warehouse
highlight(1200,445,385,80);
arrow([[1160,590],[1380,600],[1580,590]],{strokeWidth:3});
text('optional in ELT',1392,505,46);
text('later, when needed',1380,670,40,'middle',GREY);
cyl(1610,420,240,280);
text('warehouse',1730,760,46);
text('tables',1730,812,42,'middle',GREY);
text('an old idea with a new name:',60,1030,42,'start',GREY);
text('the staging area',60,1085,42,'start',GREY);
signature();
