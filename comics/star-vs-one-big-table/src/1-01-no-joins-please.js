// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-01-no-joins-please.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: a table of bookings holds ids, not names. To filter by city or room type, somebody has to join it to the table of homes.
cCaption('hoa looks for bookings in Hanoi.\nthe sheet has only numbers.',150,{size:64});
frame(60,300,1380,455,'editor','bookings');
const cols=[['booking_id',245,'end'],['listing_id',230,'end'],['guest_id',215,'end'],['amount_vnd',275,'end']],rows=[[327,4,34,'9,300,000'],[328,8,48,'2,700,000'],[329,9,39,'900,000'],[330,17,43,'2,200,000']];
highlight(425,530,115,66);
let x=60;cols.forEach(([h,w],i)=>{text(h,x+w-22,427,42,'end',GREY);rows.forEach((r,j)=>text(String(r[i]),x+w-22,503+j*74,46,'end'));x+=w;});
line(75,449,1010,449,{strokeWidth:2.2});
// the two columns hoa needs are not there
[['city',1035,140],['room type',1190,232]].forEach(([h,a,w])=>{rect(a,385,w,354,{strokeWidth:2.6,stroke:GREY,strokeLineDash:[14,10],roughness:0.7});text(h,a+w/2,431,40,'middle',GREY);[0,1,2,3].forEach(j=>text('?',a+w/2,503+j*74,50,'middle',GREY));});
lines(['listing: a home on the site. amount_vnd: the price, in vietnamese money.','join: match the rows of two tables by an id.'],W/2,816,40,54,'middle',GREY);
const gy=1800,s=0.6,head=gy-790*s;
person(260,gy,{s,mood:'unsure',look:1});person(1220,gy,{s,mood:'neutral',look:-1});
cBubble('which city is\nlisting 8 in?',320,1060,{to:[262,head-8],size:50,maxW:480});
cBubble('that is in\nthe table of homes.\nyou need a join.',1090,1065,{to:[1212,head-8],size:46,maxW:560});
cBubble('no joins, please.\ni only want to filter.',730,1500,{to:[330,1430],size:50,maxW:600});
text('hoa, marketing',260,1865,46);text('an, analyst',1220,1865,46);
signature();
