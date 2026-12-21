// size: 2000x1125
// out: decks/analytics-stack/images/20-transform-is-select.png
// Reader gets: a transform is just a saved select that turns raw tables into a tidy output table.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
text('transformation: a saved SELECT',1000,115,80);
text('bookings',40,195,42,'start'); text('countries',1010,195,42,'start');
tbl(40,215,[70,290,170,350],52,[['id','country_code','platform','created_at'],
  ['1','VN','ios','2020-01-04 09:12'],['2','VN','web','2020-01-04 10:30'],['3','SG','ios','2020-01-04 11:05'],
  ['4','VN','ios','2020-01-04 14:47'],['5','SG','ios','2020-01-04 16:20']]);
tbl(1010,215,[290,300],52,[['country_code','country_name'],['VN','Vietnam'],['SG','Singapore']]);
arrow([[420,550],[430,590],[420,625]],{strokeWidth:2.6});
arrow([[1250,385],[1050,480],[730,605]],{strokeWidth:2.6});
lines(['create table bookings_daily as','select date(created_at) as date_d,','       country_name, platform,','       count(*) as total','from bookings','left join countries using (country_code)','group by 1, 2, 3'],40,655,40,50);
arrow([[800,800],[890,778],[975,792]],{stroke:BLUE,strokeWidth:3.4});
highlight(985,595,870,320);
text('bookings_daily',1000,645,42,'start');
tbl(1000,665,[250,290,190,110],58,[['date_d','country_name','platform','total'],
  ['2020-01-04','Vietnam','ios','2'],['2020-01-04','Vietnam','web','1'],['2020-01-04','Singapore','ios','2']]);
text('5 rows in, 3 rows out (2 + 1 + 2 = 5)',1000,985,40,'start',GREY);
signature();
