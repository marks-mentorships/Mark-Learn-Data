// size: 1500x2000
// out: comics/data-modeling/images/2-06-one-table-two-roles.png
// kit: tools/comic-kit.js
// Reader gets: one date table can play two roles: join it once for the booking day and once more for the check-in day.
// tb2(x,y,cols,rows): table with a header rule; cols = [[name,width,'start'|'end'],...], each column at a fixed x
const tb2=(x,y,cols,rows,sz=40,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0);
  rect(x,y,w,rh*(rows.length+1),{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al='start'],i)=>{const tx=al==='end'?cx+cw-22:cx+22;
    text(n,tx,y+rh*0.7,sz,al,GREY);rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,al,r[i]==='...'?GREY:INK));cx+=cw;});};
cCaption('booking 44 has two dates. there is still only one date table.',140,{size:60,maxW:1250});
text('fct_bookings',150,300,44,'start');
tb2(150,320,[['booking_id',300,'end'],['booked_date_key',420,'end'],['check_in_date_key',450,'end']],[['44','20200104','20200114']],40,60);
text('dim_date',450,600,44,'end');
tb2(480,560,[['date_key',260,'end'],['day_name',280]],[['20200104','Saturday'],['20200114','Tuesday']],40,60);
arrow([[640,445],[610,500],[600,555]],{strokeWidth:3});text('booked',585,505,40,'end');
arrow([[1130,445],[1140,620],[1030,710]],{stroke:BLUE,strokeWidth:3.4});text('check_in',1170,570,40,'start');
const y=frame(90,780,1320,590,'editor','two joins, one table');
lines(['SELECT f.booking_id,','       booked.day_name   AS booked_day,','       check_in.day_name AS check_in_day','FROM fct_bookings f','JOIN dim_date AS booked','  ON booked.date_key = f.booked_date_key','JOIN dim_date AS check_in','  ON check_in.date_key = f.check_in_date_key','WHERE f.booking_id = 44;'],130,y+55,38,54);
highlight(510,1466,192,56);
tb2(240,1400,[['booking_id',260,'end'],['booked_day',320],['check_in_day',320]],[['44','Saturday','Tuesday']],40,62);
const gy=1890,s=0.45,head=gy-790*s;
person(1290,gy,{s,mood:'happy',look:-1});
cBubble('booked on a weekend, sleeps on a weekday. same booking, two answers.',640,1720,{to:[1255,head+10],size:44,maxW:700});
cLabel('an',1335,1770,{size:40});
signature();
