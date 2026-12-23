// size: 1500x2000
// out: comics/data-modeling/images/1-08-three-roles.png
// kit: tools/comic-kit.js
// Reader gets: in a question, the thing you sum is a measure, the words after "by" and "for" are attributes, and keys connect the tables.
cCaption('every question already tells you which columns you need.',130,{size:60,maxW:1100});
[['revenue',140],['by',450],['city',580],['for',770],['entire homes',930]].forEach(([w,x])=>text(w,x,440,72,'start'));
[[140,390],[580,710],[930,1340]].forEach(([a,b])=>line(a,462,b,462,{strokeWidth:3}));
highlight(555,802,360,60);
const c=frame(125,715,1240,495,'editor');
lines(['SELECT l.city_name, sum(f.amount_vnd) AS revenue_vnd','FROM fct_bookings f','JOIN dim_listing l USING (listing_id)',
  "WHERE f.state = 'checked_out'","  AND l.room_type = 'entire home'",'GROUP BY l.city_name;'],165,c+65,40,56);
// measure
arrow([[260,475],[500,640],[690,800]],{strokeWidth:2.8});text('measure: you add it up',470,570,42,'start');
// group by: over the question, down the left margin, under the SQL
line(645,375,645,330,{strokeWidth:2.8});line(645,330,62,330,{strokeWidth:2.8});line(62,330,62,1185,{strokeWidth:2.8});
line(62,1185,520,1185,{strokeWidth:2.8});arrow([[520,1185],[520,1165],[520,1147]],{strokeWidth:2.8});
text('attribute: you group by it',80,1275,42,'start');
// filter: down the right margin
line(1340,462,1420,480,{strokeWidth:2.8});line(1420,480,1420,1070,{strokeWidth:2.8});arrow([[1420,1070],[1150,1070],[815,1066]],{strokeWidth:2.8});
text('attribute: you filter on it',1390,660,42,'end');
arrow([[1030,948],[920,945],[800,948]],{strokeWidth:2.6});text('key: it joins',1050,962,42,'start');
const gy=1800,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
person(1180,gy,{s,pose:'point',mood:'happy',look:1,to:[1345,1225]});
cBubble('that is just how i ask.',480,1430,{to:[200,head-6],size:46,maxW:380});
cBubble('good. your sentence is already half of the query.',800,1650,{to:[1110,head+60],size:44,maxW:450});
cLabel('hoa',170+75*s,gy-200*s);cLabel('an',1180+75*s,gy-200*s);
cCaption('a nightly price is a number too, but it describes a home. do not add prices up.',1870,{size:40,maxW:900,color:GREY});
signature();
