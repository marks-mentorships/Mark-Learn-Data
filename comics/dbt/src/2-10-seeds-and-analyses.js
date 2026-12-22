// size: 1500x2000
// out: comics/dbt/images/2-10-seeds-and-analyses.png
// kit: tools/comic-kit.js
// Reader gets: a seed is a small csv file that dbt loads as a table, and an analysis is a saved query that dbt fills in but does not build.
cCaption('two more folders: seeds for small lists, analyses for one-off questions',130,{size:60,maxW:1300});
frame(150,250,1200,440,'editor','seeds/booking_status_descriptions.csv');
lines(['status,description','pending,Booked but not paid yet','paid,Guest has paid','completed,The stay is over','cancelled,Booking was called off','refunded,Money went back to the guest'],200,370,42,56);
text('$ dbt seed',420,755,46);
arrow([[580,740],[660,735],[730,740]],{strokeWidth:3});
highlight(750,708,400,62);
text('becomes a table',950,755,46);
frame(150,810,1200,220,'editor','analyses/top_users_by_revenue.sql');
lines(['select first_name,','  sum(amount) ...'],200,940,42,56);
text('$ dbt compile',750,1095,46);
text('becomes ready-to-paste sql, not a table',750,1155,46);
const gy=1900,s=0.4,head=gy-790*s;
person(280,gy,{s,pose:'think',mood:'unsure',look:1});
person(1200,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('linh',280-70*s,gy-380*s,{side:'left'}); cLabel('an',1200+70*s,gy-380*s);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('what does “pending” mean again?',380,1360,{to:[285,head],size:44,maxW:420});
cBubble('it’s in a table now. booked, but not paid yet.',1080,1360,{to:[1195,head],size:44,maxW:450});
signature();
