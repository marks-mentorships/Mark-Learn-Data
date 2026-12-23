// size: 1500x2000
// out: comics/data-modeling/images/1-05-prove-it.png
// kit: tools/comic-kit.js
// Reader gets: to test a claimed grain, group by its columns and keep the groups with more than one row; no rows back means the claim holds.
cCaption('a grain is a claim. an can test it with one query.',130,{size:62,maxW:1100});
const c1=frame(40,300,1000,370,'editor','claim: one row per listing');
lines(['SELECT listing_id, count(*) AS row_count','FROM app.listing_hosts','GROUP BY listing_id','HAVING count(*) > 1','ORDER BY listing_id;'],75,c1+65,38,52);
text('listing_id',1085,350,38,'start',GREY);text('row_count',1455,350,38,'end',GREY);line(1080,370,1460,370,{strokeWidth:2.4});
[[4,2],[9,2],[14,3],[17,2],[20,2]].forEach(([a,b],i)=>{text(String(a),1240,425+i*56,40,'end');text(String(b),1420,425+i*56,40,'end');});
ell(1310,412,310,56,{stroke:BLUE,strokeWidth:3.4,roughness:0.8});
line(1210,700,1310,790,{strokeWidth:6});line(1310,700,1210,790,{strokeWidth:6});
const c2=frame(40,860,1000,330,'editor','claim: one row per listing and host');
lines(['SELECT listing_id, host_id, count(*) AS row_count','FROM app.listing_hosts','GROUP BY listing_id, host_id','HAVING count(*) > 1;'],75,c2+65,38,52);
highlight(1150,955,220,84);
rect(1090,920,350,150,{strokeWidth:3});text('0 rows',1260,1014,54);
curve([[1190,1140],[1220,1165],[1240,1190]],{strokeWidth:6});curve([[1240,1190],[1280,1130],[1340,1095]],{strokeWidth:6});
const gy=1870,s=0.65,head=gy-790*s;
person(230,gy,{s,pose:'point',mood:'happy',look:1,to:[420,1205]});
cBubble('listing 4 has two hosts. so one row is not one listing.',920,1660,{to:[310,head+95],size:48,maxW:500});
cLabel('an',230-80*s,gy-300*s,{side:'left'});
signature();
