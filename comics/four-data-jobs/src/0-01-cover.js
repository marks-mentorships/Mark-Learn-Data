// size: 1500x2000
// out: comics/four-data-jobs/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: four data jobs look at the same booking, and each one sees something else: a row to fetch, a table to clean, a bar to explain, a guess to make.
text('four data jobs,',W/2,240,150);text('one booking',W/2,410,150);
highlight(318,488,866,76);
text('one row. what do you see in it?',W/2,544,56);
const xs=[215,572,928,1285],gy=1500,s=0.62,head=gy-790*s;
[fRaw,fClean,fChart,fGuess].forEach((f,i)=>{f(xs[i],730);[[868,30,24],[918,22,18],[958,14,11]].forEach(([y,w,h])=>ell(xs[i],y,w,h,{strokeWidth:2.4}));});
xs.forEach((x,i)=>person(x,gy,{s,mood:'happy',look:0}));
// the desk: a top, a front, two legs; it hides the legs of the people
add(rc.polygon([[95,1325],[1405,1325],[1460,1505],[40,1505]],O({fill:'#fff',fillStyle:'solid',strokeWidth:4})));
rect(40,1505,1420,215,{fill:'#fff',fillStyle:'solid',strokeWidth:4});
line(80,1722,80,1850,{strokeWidth:4});line(130,1722,130,1850,{strokeWidth:4});
line(1370,1722,1370,1850,{strokeWidth:4});line(1420,1722,1420,1850,{strokeWidth:4});
// booking 44, one long row
rect(130,1362,1240,100,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
[['44',205],['5',310],['2',395],['2020-01-04 10:30',640],['checked_out',990],['1,500,000',1255]].forEach(([t,x])=>text(t,x,1428,44));
[262,352,440,840,1140].forEach(x=>line(x,1362,x,1462,{strokeWidth:1.6,stroke:GREY}));
[['data','engineer'],['analytics','engineer'],['data','analyst'],['data','scientist']].forEach((l,i)=>lines(l,xs[i],1598,52,66,'middle'));
signature();
