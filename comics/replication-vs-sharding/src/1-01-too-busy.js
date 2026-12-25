// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-01-too-busy.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: before you add machines, find out who keeps the database busy: the people who only ask (reads) or the people who change something (writes). A bigger machine (vertical scaling) is the first step, but there is always a biggest one.
cCaption('what if the app gets slow on monday?\ntuan first looks at who is waiting.',150,{size:64,maxW:1300});
text('one second of a made-up monday',95,430,40,'start',GREY);
// the tower: ten slips in a row, black ones at the bottom
const x0=110,base=960,s=50,g=8,yF=base-4*(s+g)-3;
rvTower(x0,base,10,60,{cols:10,s,gap:g});
line(70,yF,760,yF,{strokeWidth:4,stroke:BLUE,strokeLineDash:[18,12],disableMultiStroke:true});
text('this machine can do 40',790,yF+15,46,'start');
highlight(862,482,345,60);rvSlip(790,480,58,false);text('60 questions',875,528,54,'start');text('read: "show me my bookings"',875,580,40,'start',GREY);
rvSlip(790,345,58,true);text('10 changes',875,393,54,'start');text('write: "cancel booking 45"',875,445,40,'start',GREY);
// the app database with its one notebook
cyl(90,1000,600,820,{curveFitting:1,roughness:1});
text('the app\u2019s database',390,1205,50);
const y=rvBook(170,1245,440,430,{title:'guest 5',size:46});
text('booking',360,y+50,40,'end',GREY);text('home',555,y+50,40,'end',GREY);
[[11,4],[44,2],[148,3],[151,20]].forEach(([b,h],i)=>{text(String(b),360,y+112+i*58,46,'end');text(String(h),555,y+112+i*58,46,'end');});
text('...',360,y+330,46,'end',GREY);
text('one page per guest',390,1885,44);
const gy=1790,p=0.46,head=gy-790*p;
person(845,gy,{s:p,look:1,mood:'unsure'});person(1330,gy,{s:p,look:-1});
cBubble('do we need a bigger machine?',985,905,{to:[850,head-8],size:46,maxW:360});
cBubble('yes, first.\nbut there is\na biggest one.',1235,1200,{to:[1322,head-8],size:42,maxW:420});
text('linh, founder',865,1860,44);text('tuan, engineer',1310,1860,44);
signature();
