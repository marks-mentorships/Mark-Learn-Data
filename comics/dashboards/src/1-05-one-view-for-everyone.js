// size: 1500x2000
// out: comics/dashboards/images/1-05-one-view-for-everyone.png
// kit: tools/comic-kit.js
// Reader gets: a view is a saved query with a name, so every dashboard can read the same rule from one place.
cCaption('a card can be forgotten. so an puts the rule into the database, as a view.',150,{size:62,maxW:1250});
highlight(135,681,455,58);
frame(100,310,1300,520,'editor');
lines(['CREATE OR REPLACE VIEW metric_daily_revenue AS','SELECT created_at AS day, city, sum(amount) AS revenue','FROM fct_bookings','JOIN dim_listings USING (listing_id)',"WHERE status = 'paid'",'GROUP BY day, city;'],150,450,42,68);
arrow([[330,840],[315,880],[320,930]]);
arrow([[1170,840],[1185,880],[1180,930]]);
lines(['a view stores the SQL, not the rows.','it always reads the current data.'],W/2,885,38,48,'middle',GREY);
text('marketing',320,974,46);text('sales',1180,974,46);
[60,920].forEach(x=>{frame(x,1005,520,230,'browser','revenue, march');text('1.20M',x+260,1190,90);});
const gy=1895,s=0.48,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});
person(750,gy,{s,pose:'wave',mood:'happy'});
person(1350,gy,{s,mood:'happy',look:-1});
cBubble('change it here, and it changes everywhere.',480,1360,{to:[735,head],size:44,maxW:560});
cBubble('1.20M. now mine says it too.',1175,1360,{to:[1350,head],size:44,maxW:400});
cLabel('hoa',190,1790);cLabel('an',790,1790);cLabel('bao',1310,1790,{side:'left'});
signature();
