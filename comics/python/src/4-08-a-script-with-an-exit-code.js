// size: 1500x2000
// out: comics/python/images/4-08-a-script-with-an-exit-code.png
// kit: tools/comic-kit.js
// Reader gets: a script for the night takes its input from the command line, and its exit code tells the caller whether it worked.
cCaption('at night nobody reads the screen. so the script answers with a number.',140,{size:62,maxW:1250});
const y0=frame(70,270,1360,480,'terminal');
highlight(96,y0+349,48,52);
['$ python report_script.py data/bookings.csv --month 2026-03','2026-03: 78 bookings, 249,470,000 VND','$ echo $?','0','$ python report_script.py data/booking.csv --month 2026-03','ERROR:root:file not found: data/booking.csv','$ echo $?','1'].forEach((l,i)=>text(l,110,y0+55+i*47,38,'start'));
rect(60,830,350,150);text('report_script.py',235,918,38);
[['result: print',830],['messages: logging',905],['exit code: 0 or 1',985]].forEach(([t,y])=>{arrow([[415,905],[480,(905+y-12)/2],[555,y-12]]);text(t,575,y,40,'start');});
ell(1270,940,150,150);line(1270,940,1270,890);line(1270,940,1305,955);text('scheduler',1270,1060,38);
arrow([[935,972],[1060,950],[1188,942]],{stroke:BLUE,strokeWidth:3.6});
text('0: it worked',60,1055,38,'start',GREY);text('anything else: it failed',60,1105,38,'start',GREY);
text('78: confirmed bookings only',1420,1125,38,'end',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'neutral',look:-1});
cLabel('an',200,1760);cLabel('tuan',1300,1830,{side:'left'});
cBubble('one letter missing in the name, and it says 1.',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('zero means sleep. anything else means wake somebody.',940,1640,{to:[1310,head-5],size:44,maxW:470});
signature();
