// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-04-type-2-all-three.png
// kit: tools/comic-kit.js
// Reader gets: type 2 adds a row per version with dates, and answers all three questions, if the join uses the dates.
const tick=(x,y)=>{curve([[x-34,y],[x-20,y+20],[x-12,y+26]],{strokeWidth:5});curve([[x-12,y+26],[x+6,y-8],[x+34,y-34]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};

cCaption('type 2 adds a row for each new price, with dates.',130,{size:64,maxW:1100});
highlight(68,383,964,76);
rect(60,300,980,335);line(60,380,1040,380,{strokeWidth:2.4});
text('nightly_price_vnd',420,354,40,'end',GREY);text('valid_from',470,354,40,'start',GREY);text('valid_to',770,354,40,'start',GREY);
[['600,000','2019-10-26','2020-02-01','on 4 january?'],['700,000','2020-02-01','2020-05-20','before?'],['900,000','2020-05-20','9999-12-31','now?']].forEach(([p,f,t,q],i)=>{const y=438+i*84;
  text(p,420,y,48,'end');text(f,470,y,42,'start');text(t,770,y,42,'start');
  text(q,1130,y,44,'start');arrow([[1118,y-14],[1085,y-16],[1052,y-14]],{strokeWidth:2.8});});
text('valid_to: the day the next price starts. 9999-12-31: no end yet.',60,682,38,'start',GREY);
text('booking 43: made on 2020-01-04, 5 nights, 3,000,000',750,772,44);
const pj=(x,t,rows,sum,ok)=>{text(t,x+330,860,46);rect(x,885,660,385);line(x,950,x+660,950,{strokeWidth:2.4});
  text('booking',x+30,932,40,'start',GREY);text('price',x+400,932,40,'end',GREY);text('amount',x+630,932,40,'end',GREY);
  rows.forEach((p,i)=>{const y=1008+i*62;text('43',x+30,y,44,'start');text(p,x+400,y,44,'end');text('3,000,000',x+630,y,44,'end');});
  line(x+20,1168,x+640,1168,{strokeWidth:2.4});text(rows.length+(rows.length>1?' rows':' row'),x+30,1234,44,'start');text(sum,x+630,1234,50,'end');(ok?tick:cross)(x+290,1218);};
pj(60,'join on the home only',['600,000','700,000','900,000'],'9,000,000',false);
pj(780,'join on the home and the day',['600,000'],'3,000,000',true);
const gy=1890,s=0.5,head=gy-790*s;
person(240,gy,{s,mood:'unsure',look:1});person(1230,gy,{s,mood:'happy',look:-1});
cBubble('one booking, three times?',560,1445,{to:[262,head+4],size:46,maxW:360});
cBubble('the dates pick the right row.',860,1690,{to:[1200,head+20],size:46,maxW:360});
cLabel('hoa',290,1790);cLabel('an',1280,1790);
signature();
