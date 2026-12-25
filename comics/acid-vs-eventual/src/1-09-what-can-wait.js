// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-09-what-can-wait.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: payments and bookings cannot wait, so they go to the main database. view counts, search results and dashboards can come from a copy that is a little late.
cCaption('so is it a bug? no.\nthe screen may be old, the booking may not.',130,{size:62,maxW:1400});
const c=frame(60,290,790,900,'browser','what wei sees (a made-up day)');
text('Train Street Flat',100,c+85,60,'start');text('1,204 views',100,c+165,48,'start');
strip(100,c+215,177,170,'free',{day:64,size:46});
rect(100,c+455,708,110,{strokeWidth:3.6});text('book 9 july',454,c+528,58);
highlight(118,c+668,672,92);rect(100,c+650,708,130,{strokeWidth:2.6});text('sorry, 9 july is already booked',454,c+732,46);
cyl(1010,290,400,390,{strokeWidth:3.6});text('copy',1210,440,56);lines(['views, search,','dashboards'],1210,515,44,58,'middle');
cyl(1010,770,400,390,{strokeWidth:3.6});text('main database',1210,920,52);lines(['bookings,','payments'],1210,995,44,58,'middle');
arrow([[995,480],[700,490],[395,508]]);arrow([[995,570],[930,610],[825,640]]);
arrow([[825,850],[910,850],[995,880]],{stroke:BLUE});arrow([[995,1040],[910,1070],[825,1075]]);
text('may be late',1210,735,44,'middle',GREY);text('decides',1210,1215,44,'middle',GREY);
const gy=1880,s=0.56,head=gy-790*s;
person(180,gy,{s,look:1,mood:'happy'});person(1230,gy-30,{s,look:-1,mood:'happy'});
cBubble('so nobody can book a night twice.',625,1390,{to:[205,head-2],size:48,maxW:460});
cBubble('and my dashboard may be a bit late.',760,1690,{to:[1182,head+45],size:48,maxW:460});
cLabel('linh',180+75*s,gy-190*s);cLabel('an',1230+75*s,gy-30-190*s);
signature();
