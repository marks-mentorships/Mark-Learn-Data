// size: 1500x2000
// out: comics/python/images/3-04-change-with-loc.png
// kit: tools/comic-kit.js
// Reader gets: picking rows first and then changing them only changes a copy, while .loc changes the real table.
const cd3=(arr,x,y,sz=38,lh=50)=>arr.forEach((s,i)=>{const b=s.trimStart();text(b,x+(s.length-b.length)*sz*0.55,y+i*lh,sz,'start');});
cCaption('bao says cancelled bookings are worth 0.\nan\u2019s first try changes nothing.',140,{size:60});
highlight(84,970,800,56);
frame(60,290,860,250,'editor');
cd3(['cancelled = bookings["status"] == "cancelled"','bookings[cancelled]["amount_vnd"] = 0','print(bookings["amount_vnd"].sum())'],90,405,38,50);
// cross
line(1335,300,1420,385,{strokeWidth:6});line(1420,300,1335,385,{strokeWidth:6});
// doodle: a table, a loose copy of a few rows, a bin
rect(945,310,150,150,{strokeWidth:2.8});[347,385,422].forEach(y=>line(945,y,1095,y,{strokeWidth:1.8}));line(995,310,995,460,{strokeWidth:1.8});
rect(1150,395,150,80,{strokeWidth:2.6});line(1150,435,1300,435,{strokeWidth:1.6});text('0',1225,428,38);
arrow([[1315,450],[1360,470],[1366,525]]);
line(1320,545,1420,545,{strokeWidth:3});line(1332,545,1345,655);line(1408,545,1395,655);line(1345,655,1395,655);
frame(60,570,1210,220,'terminal');
text('ChainedAssignmentError: A value is being set on a copy ...',90,695,38,'start');text('1911200000',90,755,38,'start');
text('a warning. the script goes on',665,850,42,'middle',GREY);
frame(60,890,900,330,'editor');
cd3(['bookings.loc[cancelled, "amount_vnd"] = 0'],90,1010,40);
cd3(['print(bookings["amount_vnd"].sum())'],90,1190,40);
text('which rows',320,1110,40,'middle',GREY);line(335,1074,400,1032,{stroke:GREY,strokeWidth:2.4});
text('which column',700,1110,40,'middle',GREY);line(690,1074,620,1032,{stroke:GREY,strokeWidth:2.4});
frame(1010,990,430,170,'terminal');text('1619590000',1040,1120,40,'start');
curve([[1350,900],[1370,935],[1382,945]],{strokeWidth:6});curve([[1382,945],[1405,900],[1440,865]],{strokeWidth:6});
const gy=1900,s=0.52,head=gy-790*s;
person(170,gy,{s,look:1});person(1200,gy,{s,mood:'unsure',look:-1});
cBubble('the total did not move.',470,1370,{to:[205,head],size:46,maxW:380});
cBubble('i changed a copy. rows and column belong in one step.',750,1660,{to:[1150,head+40],size:44,maxW:440});
cLabel('bao',170+75*s,gy-300*s);cLabel('an',1200-75*s,gy-300*s,{side:'left'});
signature();
