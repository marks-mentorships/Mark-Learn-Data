// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-08-still-a-person.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: a hashed number is pseudonymised, not anonymous. We can still link it to one guest, so for us it stays personal data in EU law (GDPR). A count that leads back to nobody is anonymous.
cCaption('the number is gone. is the table anonymous?\nlook at what still hangs on the hash.',130,{size:60,maxW:1420});
const px=750,gy=1210,s=0.88;
[[440,430],[440,680],[440,930],[1060,430],[1060,680],[1060,930]].forEach(([x,y],i)=>{line(x,y,i<3?px-165:px+165,845,{strokeWidth:2.6,stroke:GREY});});
[[250,430,'booking 3','Hanoi, 3 nights'],[250,680,'booking 191','Da Nang, 3 nights'],[250,930,'booking 214','Da Lat, 4 nights'],[1250,430,'booking 377','Da Nang, 19 july'],[1250,680,'ticket 31','check-in'],[1250,930,'ticket 36','refund']].forEach(([x,y,a,b])=>{
  rect(x-190,y-80,380,160,{strokeWidth:3.2,fill:'#fff',fillStyle:'solid'});text(a,x,y-12,50);text(b,x,y+48,42);});
person(px,gy,{s,mood:'unsure'});
highlight(560,788,380,115);hmStrip(px,845,340,'0259d17b',60);
text('7 bookings (4 of them here), 2 tickets, one guest: tam',px,1300,48);
rect(60,1360,680,380,{strokeWidth:3.4});text('pseudonymised',400,1435,58);lines(['the guest got another name,','but we can find them again.','in EU law it is still','personal data for us.'],400,1510,46,60,'middle');
rect(780,1360,660,380,{strokeWidth:3.4});text('anonymous',1110,1435,58);lines(['"50 guests from Vietnam','have booked."','it leads back to nobody.'],1110,1530,46,62,'middle');
text('other countries have laws of their own',90,1800,40,'start',GREY);
signature();
