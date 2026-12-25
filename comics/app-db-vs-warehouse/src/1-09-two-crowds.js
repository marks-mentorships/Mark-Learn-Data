// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-09-two-crowds.png
// kit: tools/comic-kit.js
// Reader gets: OLTP is many people with tiny questions, OLAP is a few people with heavy ones. The words name the work. Most OLTP databases store rows, most OLAP databases store columns.
cCaption('two crowds, two kinds of work.',130);
// the guests
text('OLTP: many tiny questions',60,238,62,'start');text('online transaction processing',1440,238,40,'end');
for(let r=0;r<3;r++)for(let c=0;c<11;c++)person(110+c*76+(r%2)*36,665+r*152,{s:0.19,look:1,mood:(r+c)%3?'happy':'neutral'});
cBubble('show my booking.',480,360,{to:[338,508],size:42,maxW:440});
for(let i=0;i<5;i++)arrow([[965,520+i*88],[1005,512+i*88],[1045,520+i*88]],{strokeWidth:2.6});
cyl(1075,430,365,480,{strokeWidth:3.6});for(let i=0;i<5;i++)rect(1097,560+i*56,321,40,{strokeWidth:2.8});
text('mostly row stores',1257,970,38);
line(60,1035,1440,1035,{strokeWidth:2.6,stroke:GREY,strokeLineDash:[16,14],roughness:0.6});
// the colleagues
text('OLAP: a few heavy questions',60,1130,62,'start');text('online analytical processing',1440,1130,40,'end');
[['an',115,'analyst'],['tuan',290,'engineer'],['linh',465,'founder'],['hoa',650,'marketing'],['bao',825,'sales']].forEach(([n,x,job],i)=>{person(x,1745,{s:0.4,look:1,mood:i%2?'neutral':'happy'});text(n,x,1797,46);text(job,x,1842,38,'middle',GREY);});
cBubble('bookings per city, per month?',560,1254,{to:[643,1420],size:44,maxW:760});
arrow([[900,1590],[965,1570],[1045,1590]],{strokeWidth:7});
cyl(1075,1290,365,500,{strokeWidth:3.6});for(let i=0;i<6;i++)rect(1097+i*55,1425,42,285,{strokeWidth:2.8});
text('mostly column stores',1252,1842,38);
text('a drawing, not real counts',60,1940,38,'start',GREY);
signature();
