// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-06-a-new-name.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: when a home gets a new name, the star changes one row. In the big table 36 bookings carry the old name, so many teams do not repair it: they build it again from the star.
cCaption('what if Train Street Flat\ngets a new name?',150,{size:64});
const s1=0.5,g1=760;person(150,g1,{s:s1,mood:'happy',look:1,pose:'point',to:[318,590]});text('an',150,g1+58,46);
highlight(533,545,350,76);
obTab(330,440,'dim_listing: 1 row changes',[['listing_id',205,'end'],['title',360],['city_name',235],['room_type',280]],[[8,'',"Hanoi",'entire home']],{size:42,rh:170});
text('Railway Flat',553,603,50,'start');text('Train Street Flat',553,655,40,'start',GREY);line(545,646,875,640,{strokeWidth:4});
// 36 bookings of home 8: the real ids
const ids=[13,42,43,45,49,59,61,75,87,92,112,121,123,130,147,155,161,171,187,195,215,216,257,276,287,316,321,325,328,335,337,349,356,358,366,400];
text('obt_bookings: 36 rows change',90,884,46,'start');
ids.forEach((d,i)=>{const a=90+(i%3)*445,b=915+Math.floor(i/3)*50;rect(a,b,430,46,{strokeWidth:2,roughness:0.8});
  text(String(d),a+82,b+36,38,'end',GREY);text('Train Street Flat',a+106,b+36,38,'start');line(a+100,b+25,a+418,b+22,{strokeWidth:2,roughness:0.8});});
const gy=1880,s=0.42,head=gy-790*s;
person(200,gy,{s,mood:'neutral',look:1});text('tuan',200,1935,44);
cBubble('i do not repair 36 rows.\nevery night i build this table\nagain, from the star.',850,1715,{to:[245,head+30],size:44,maxW:900});
signature();
