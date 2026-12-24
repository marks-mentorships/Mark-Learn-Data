// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-03-one-big-table.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: one big table (OBT) writes the home, the guest and the day on every booking. Nobody has to join, but "Hanoi" stands there 114 times.
cCaption('one big table: every booking carries\nits home, its guest and its day.',150,{size:62});
obTab(50,405,'obt_bookings',[['booking_id',225,'end'],['title',360],['city_name',225],['room_type',285],['guest_name',295]],
  [[327,'Quiet Attic','Hanoi','entire home','Ha Phan'],[328,'Train Street Flat','Hanoi','entire home','Marcus Koh'],[329,'Beach Cabin','Da Nang','entire home','Jia Ong'],[330,'Marina Flat','Singapore','private room','Seoyeon Park']],{size:39,rh:68,bleed:true,note:'obt: one big table'});
text('and on it goes: country, weekday, month, nights, price',1290,805,40,'end',GREY);arrow([[1310,792],[1370,790],[1440,792]],{stroke:GREY,strokeWidth:3});
// the city of all 400 bookings, in the order of booking_id. 1 = Hanoi, 0 = another city
const H4='0110100000101100000000101010000000000000011110011100000001101000011000100010000000000010101110010010101101000001000010011010100101001000000100000010000100100000100000010010000010000001001000001010000100000001100000110011011000001010100000000010000000000010101000000100000000011001001100101000010011000000010001000001100110101011000101101000010100001010000101001000110110000001000011100010000000010001';
text('the city column, all 400 bookings',110,945,48,'start');
[...H4].forEach((c,i)=>{const a=110+(i%40)*32,b=975+Math.floor(i/40)*36;rect(a,b,26,29,c==='1'?{strokeWidth:1.6,roughness:0.6,fill:'#c9b3f5',fillStyle:'solid'}:{strokeWidth:1.2,stroke:'#999',roughness:0.6});});
rect(110,1392,42,42,{strokeWidth:2,roughness:0.6,fill:'#c9b3f5',fillStyle:'solid'});text('Hanoi, 114 times',175,1430,58,'start');
text('in the star: 7 times. Hanoi has 7 homes.',175,1495,44,'start');
const gy=1830,s=0.55,head=gy-790*s;
person(1290,gy,{s,mood:'happy',look:-1});cLabel('hoa',1255,1795,{side:'left',size:46});
cBubble('i pick Hanoi in the filter.\nno join. thank you!',620,1725,{to:[1230,head+60],size:50,maxW:760});
signature();
