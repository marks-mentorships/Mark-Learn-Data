// size: 1500x2000
// out: comics/cicd/images/3-08-test-before-the-join.png
// kit: tools/comic-kit.js
// Reader gets: a join can drop a bad row before the test sees it, so test where the problem is still visible.
cCaption('booking 44 points to listing 99. there is no listing 99. and every check is green.',130,{size:60,maxW:1300});
const tbl308=(x,name)=>{text(name,x+210,350,44);rect(x,375,420,200);line(x,450,x+420,450,{strokeWidth:2.4});line(x+210,375,x+210,x<500?575:450,{strokeWidth:2.4});
  text('booking_id',x+105,426,38);text('listing_id',x+315,426,38);};
highlight(75,475,400,74);
tbl308(65,'stg_bookings');text('44',170,528,46);text('99',380,528,46);
tbl308(1015,'fct_bookings');text('0 rows for',1225,505,38,'middle',GREY);text('booking 44',1225,553,38,'middle',GREY);
line(540,400,960,400);line(540,400,720,580);line(960,400,780,580);line(720,580,720,610);line(780,580,780,610);
text('inner join',750,450,40);text('stg_listings',750,495,38);
arrow([[492,475],[530,470],[575,455]]);arrow([[925,455],[965,472],[1008,475]]);
curve([[750,615],[765,665],[850,700],[920,742]],{stroke:GREY,strokeWidth:2,strokeLineDash:[10,12]});
rect(905,745,230,100,{strokeWidth:2.6,roughness:2.4});text('44, 99',1020,810,46);
const t=frame(60,700,740,495,'editor','staging.yml');
lines(['- name: stg_bookings','  columns:','    - name: listing_id','      data_tests:','        - relationships:','            arguments:',"              to: ref('stg_listings')",'              field: listing_id'],100,t+52,38,50);
arrow([[230,695],[215,640],[230,590]],{stroke:BLUE,strokeWidth:4});
const gy=1900,s=0.48,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1270,gy,{s,mood:'neutral',look:-1});
cBubble('a whole booking is gone, and nobody complained.',520,1352,{to:[250,head-4],size:44,maxW:460});
cBubble('test it here, before the join.',1085,1345,{to:[1262,head-6],size:46,maxW:460});
cLabel('an',230+60*s,gy-380*s);
cLabel('tuan',1270-60*s,gy-380*s,{side:'left'});
signature();
