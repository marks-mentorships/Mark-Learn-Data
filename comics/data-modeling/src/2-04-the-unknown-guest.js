// size: 1500x2000
// out: comics/data-modeling/images/2-04-the-unknown-guest.png
// kit: tools/comic-kit.js
// Reader gets: an extra row with key -1, "Unknown", gives every booking a guest to point at, so no join drops it.
// tb2(x,y,cols,rows): table with a header rule; cols = [[name,width,'start'|'end'],...], each column at a fixed x
const tb2=(x,y,cols,rows,sz=40,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0);
  rect(x,y,w,rh*(rows.length+1),{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al='start'],i)=>{const tx=al==='end'?cx+cw-22:cx+22;
    text(n,tx,y+rh*0.7,sz,al,GREY);rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,al,r[i]==='...'?GREY:INK));cx+=cw;});};
cCaption('an adds one more guest: the one we do not know.',150,{size:62,maxW:1200});
['booking 44, user 5','booking 35, user NULL','booking 19, user 81 (deleted)'].forEach((s,i)=>{
  rect(50,385+i*130,580,90,{strokeWidth:2.8});text(s,340,445+i*130,40);});
text('dim_guest',760,370,46,'start');
highlight(765,519,700,62);
tb2(760,390,[['guest_key',220,'end'],['full_name',200],['country_name',290]],[['55','Jia Koh','Singapore'],['-1','Unknown','Unknown']],38,64);
arrow([[640,430],[690,450],[750,488]],{strokeWidth:2.8});
arrow([[640,560],[690,555],[750,548]],{strokeWidth:2.8});
arrow([[640,690],[710,645],[750,570]],{strokeWidth:2.8});
const y=frame(100,760,1300,430,'editor','find the guest key');
ell(475,y+108,520,74,{stroke:BLUE,strokeWidth:3});
lines(['SELECT b.id AS booking_id,','       coalesce(g.guest_key, -1) AS guest_key','FROM app.bookings b','LEFT JOIN dim_guest g ON g.guest_id = b.user_id','WHERE b.id IN (19, 35, 44)','ORDER BY b.id;'],140,y+68,40,52);
tb2(1020,1220,[['booking_id',220,'end'],['guest_key',210,'end']],[['19','-1'],['35','-1'],['44','55']],38,54);
text('now an inner join keeps all 400 bookings:',80,1300,40,'start',GREY);text('1,306,100,000',80,1355,40,'start',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(300,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('a booking may have no guest. it never has no row.',760,1600,{to:[335,head+10],size:46,maxW:480});
cLabel('an',245,1730,{side:'left'});
signature();
