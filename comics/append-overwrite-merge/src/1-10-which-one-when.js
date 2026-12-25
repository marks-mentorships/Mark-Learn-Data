// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: append for events that never change, overwrite for a day you can fetch again in full, merge for rows that change later.
cCaption('two questions: do rows change later?\ncan you get the whole day again?',150,{size:64,maxW:1400});
const Y=[320,740,1160];
Y.forEach(y=>rect(60,y,1380,390,{strokeWidth:3.6}));
pile(130,Y[0]+355,260,74,[['click 1'],['click 2'],['click 3'],['click 4']],{size:44});
dayBox(135,Y[1]+75,250,280,'4 january',[['43'],['44']],{ch:78,size:48,lab:42,m:18});
rack(125,Y[2]+50,270,97,[['43','43'],['44','44'],['45','45']],{size:44,vsize:48,tab:90});
[['append',['rows never change, like clicks,','and you cannot get the day again.','drop doubles by id when you read.']],
 ['overwrite',['you can get the whole day again,','and old days do not change.','late rows? refill a few days.']],
 ['merge',['old rows change later,','like the state of a booking,','and each row has its own id.']]].forEach(([t,l],i)=>{
  text(t,500,Y[i]+90,70,'start');text('take this when',500,Y[i]+155,42,'start',GREY);lines(l,500,Y[i]+225,50,64);});
const gy=1890,s=0.36;
person(230,gy,{s,mood:'happy',look:1});cLabel('an',265,1850);
cBubble('a small table? overwrite all of it, every time.',800,1720,{to:[285,gy-650*s],size:46,maxW:620});
signature();
