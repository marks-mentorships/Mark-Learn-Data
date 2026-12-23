// size: 1500x2000
// out: comics/data-modeling/images/1-04-the-grain.png
// kit: tools/comic-kit.js
// Reader gets: the grain of a table is what one row stands for, and you say it as "one row per ...".
const tblQ=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let px=x;cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?px+c[1]-16:px+16,an=end?'end':'start';
    text(c[0],tx,y+rh*0.68,sz,an,GREY);rows.forEach((r,j)=>text(String(r[i]),tx,y+rh*(j+1)+rh*0.68,sz,an,r[i]==='...'?GREY:INK));px+=c[1];});
  return y+h;};
cCaption('before an uses a table, there is one question to ask.',150,{size:62,maxW:1200});
const rh=58;
const rowQ=(x,w,y,sx,a,b,hl)=>{const cy=y+rh*2.5;ell(x+w/2,cy,w+50,rh+6,{strokeWidth:3,roughness:0.9});
  line(x+w+28,cy,sx-18,cy,{strokeWidth:2.4});if(hl)highlight(sx-12,cy-48,320,b?112:66);
  text(a,sx,b?cy-4:cy+14,44,'start');if(b)text(b,sx,cy+48,44,'start');};
text('app.bookings',80,335,44,'start');
tblQ(80,355,[['id',130,'end'],['user_id',200,'end'],['listing_id',230,'end']],[[43,12,8],[44,5,2],[45,9,8]],38,rh);
rowQ(80,560,355,760,'one row per booking');
text('app.listing_hosts',80,655,44,'start');
tblQ(80,675,[['listing_id',220,'end'],['host_id',180,'end'],['share_pct',220,'end']],[[3,3,100],[4,2,60],[4,5,40]],38,rh);
rowQ(80,620,675,780,'one row per','listing and host',true);
text('app.listing_changes',80,975,44,'start');
tblQ(80,995,[['listing_id',210,'end'],['changed_on',260],['nightly_price_vnd',360,'end']],[[8,'2019-10-26','600,000'],[8,'2020-02-01','700,000'],[8,'2020-05-20','900,000']],38,rh);
rowQ(80,830,995,1000,'one row per','change to a listing');
const gy=1880,s=0.55,head=gy-790*s;
person(160,gy,{s,mood:'neutral',look:1});
person(1300,gy,{s,mood:'happy',look:-1});
cBubble('one row per what?',480,1370,{to:[195,head-6],size:48,maxW:420});
cBubble('if i can\u2019t finish that sentence, i\u2019m not ready to use the table.',820,1660,{to:[1230,head+70],size:44,maxW:500});
cLabel('tuan',160+75*s,gy-200*s);cLabel('an',1300+75*s,gy-200*s);
signature();
