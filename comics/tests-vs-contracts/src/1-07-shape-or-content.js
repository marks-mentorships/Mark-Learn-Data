// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-07-shape-or-content.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a contract check looks at the shape, the columns and types. a data test looks at the content, the rows.
cCaption('is the contract enough?\nwhat if a price is 0,\nor a booking comes twice?',130,{size:62});
text('raw_bookings',100,470,48,'start');
highlight(106,904,838,192);
kTable(100,500,[['id',170,'end'],['listing_id',310,'end'],['amount_vnd',370,'end']],
  [['bigint','bigint','bigint'],['46','21','6,600,000'],['47','5','2,400,000'],['47','5','2,400,000'],['48','18','0']],{size:50,rh:100});
line(100,700,950,700,{strokeWidth:2.4});
// the contract looks at the header, the lens at the rows
text('contract',1245,385,48);kPaper(1155,410,180,230,true);
arrow([[1140,590],[1060,594],[970,598]],{strokeWidth:4});
kLens(912,1052,56,1085,1480);
const gy=1810,s=0.7;
kLeft(1235,gy,{s,pose:'point',mood:'unsure',look:1,to:[1085,1480]});cLabel('an',1280,gy-180);
cBubble('every column\nis right.\ntwo rows\nare wrong.',1215,900,{to:[1233,gy-790*s-6],size:44,maxW:300});
kTick(140,1255,1.2);text('contract check: the shape',205,1250,50,'start');text('names and types are right',205,1315,44,'start');
kCross(140,1435,1.2);text('data test: the content',205,1430,50,'start');text('two rows are wrong',205,1495,44,'start');
lines(['a contract can list rules for values too.','a test still has to look at the rows.'],100,1640,40,56,'start',GREY);
signature();
