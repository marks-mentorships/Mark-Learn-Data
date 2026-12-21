// size: 1500x2000
// out: comics/analytics-stack/images/2-08-transform-is-select.png
// kit: tools/comic-kit.js
// Reader gets: a transformation is a SELECT saved as a table: five raw bookings become three tidy rows per day, country and platform.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('the raw data is in. now an cleans it with the SQL an already knows.',150,{size:62});
text('bookings',40,330,42,'start'); text('countries',870,330,42,'start');
tbl(40,350,[50,265,170,315],48,[['id','country_code','platform','created_at'],
  ['1','VN','ios','2020-01-04 09:12'],['2','VN','web','2020-01-04 10:30'],['3','SG','ios','2020-01-04 11:05'],
  ['4','VN','ios','2020-01-04 14:47'],['5','SG','ios','2020-01-04 16:20']]);
tbl(870,350,[265,280],48,[['country_code','country_name'],['VN','Vietnam'],['SG','Singapore']]);
arrow([[400,650],[410,668],[400,690]],{strokeWidth:2.6});
arrow([[1130,510],[960,590],[760,680]],{strokeWidth:2.6});
['create table bookings_daily as','select date(created_at) as date_d,','       country_name, platform,','       count(*) as total','from bookings','left join countries using (country_code)','group by 1, 2, 3']
  .forEach((s,i)=>text(s,40,730+i*46,40,'start'));
highlight(690,1030,775,320);                         // the saved result
text('bookings_daily',705,1075,42,'start');
tbl(705,1095,[215,265,170,100],58,[['date_d','country_name','platform','total'],
  ['2020-01-04','Vietnam','ios','2'],['2020-01-04','Vietnam','web','1'],['2020-01-04','Singapore','ios','2']]);
arrow([[810,960],[960,985],[1060,1055]],{stroke:BLUE,strokeWidth:3.4});
text('5 rows in, 3 rows out (2 + 1 + 2 = 5)',1440,1410,38,'end',GREY);
const gy=1880,s=0.58,head=gy-790*s;
person(280,gy,{s,pose:'wave',mood:'happy',look:1});
cLabel('an',325,gy-220);
cBubble('a transform is just a saved SELECT.',360,1200,{to:[290,head],size:46,maxW:440});
signature();
