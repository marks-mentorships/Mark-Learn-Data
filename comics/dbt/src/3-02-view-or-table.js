// size: 1500x2000
// out: comics/dbt/images/3-02-view-or-table.png
// kit: tools/comic-kit.js
// Reader gets: a view is cheap to build but does its work at each read; a table does the work once and is quick to read.
cCaption('a view saves the question.\na table saves the answer.',170);
text('view',390,340,64);text('table',1110,340,64);
line(750,310,750,860,{strokeWidth:2,stroke:GREY});
// view: a sheet with a query
rect(280,390,220,260,{strokeWidth:2.8});
text('select ...',390,500,42);
[550,585].forEach(y=>line(315,y,465,y,{strokeWidth:2,stroke:GREY}));
// table: a grid of rows
rect(970,390,280,260,{strokeWidth:2.8});
[1,2,3,4].forEach(i=>line(970,390+i*52,1250,390+i*52,{strokeWidth:2}));
[1,2].forEach(i=>line(970+i*93,390,970+i*93,650,{strokeWidth:2}));
text('build: quick',390,740,42);text('read: runs the query every time',390,810,40);
text('build: does all the work once',1110,740,40);text('read: quick',1110,810,42);
highlight(624,972,394,62);
frame(230,870,1040,190,'editor');
text("{{ config(materialized='table') }}",750,1018,44);
text('one model can differ from its folder',750,1115,40,'middle',GREY);
const gy=1890,s=0.47,head=gy-790*s;
person(290,gy,{s,pose:'think',mood:'unsure',look:1});
person(1190,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('the bookings page takes so long to load.',390,1300,{to:[295,head],size:44,maxW:500});
cBubble('it asks the same question every time. i\u2019ll save the answer.',1090,1300,{to:[1185,head],size:44,maxW:560});
cLabel('hoa',290-70*s,gy-380*s,{side:'left'});
cLabel('an',1190+70*s,gy-380*s);
signature();
