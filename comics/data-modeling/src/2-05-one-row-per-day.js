// size: 1500x2000
// out: comics/data-modeling/images/2-05-one-row-per-day.png
// kit: tools/comic-kit.js
// Reader gets: a date dimension has one row for every day, so "weekend" is defined once and days with no bookings still show up.
// tb2(x,y,cols,rows): table with a header rule; cols = [[name,width,'start'|'end'],...], each column at a fixed x
const tb2=(x,y,cols,rows,sz=40,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0);
  rect(x,y,w,rh*(rows.length+1),{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al='start'],i)=>{const tx=al==='end'?cx+cw-22:cx+22;
    text(n,tx,y+rh*0.7,sz,al,GREY);rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,al,r[i]==='...'?GREY:INK));cx+=cw;});};
cCaption('bao asks about weekends. an builds a table of days.',150,{size:62,maxW:1200});
text('dim_date',60,350,46,'start');
text('one row per day, 731 rows for 2019 and 2020',60,405,40,'start',GREY);
highlight(64,566,1052,120);
tb2(60,440,[['date_key',230,'end'],['full_date',300],['day_name',270],['is_weekend',260]],
  [['20200103','2020-01-03','Friday','false'],['20200104','2020-01-04','Saturday','true'],
   ['20200105','2020-01-05','Sunday','true'],['20200106','2020-01-06','Monday','false']]);
text('bookings made',1430,482,38,'end',GREY);
['0','2','0','0'].forEach((n,i)=>text(n,1300,545+i*62,40,'end',GREY));
text('a quiet day still has a row',1430,810,40,'end',GREY);
const y=frame(160,870,1180,190,'editor','dim_date');
text('isodow(full_date) IN (6, 7) AS is_weekend',200,y+74,42,'start');
text('isodow: Monday is 1, Sunday is 7',750,1108,40,'middle',GREY);
const gy=1870,s=0.6,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1260,gy,{s,mood:'happy',look:-1});
cBubble('is friday a weekend?',450,1260,{to:[245,head-6],size:48,maxW:420});
cBubble('we decide once, in here. then every report agrees.',820,1550,{to:[1215,head+10],size:46,maxW:480});
cLabel('bao',180,1720,{side:'left'});cLabel('an',1310,1720);
signature();
