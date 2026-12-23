// size: 1500x2000
// out: comics/data-modeling/images/4-05-shared-dimensions.png
// kit: tools/comic-kit.js
// Reader gets: when several facts share the same dimensions, their numbers can be compared; the bus matrix shows which ones do.
cCaption('now there are support tickets too.\ndo they get their own list of cities?',130,{size:60,maxW:1350});
highlight(65,462,1350,168);
rect(60,360,1380,460);line(60,450,1440,450,{strokeWidth:2.6});line(350,360,350,820,{strokeWidth:2.4});
const bx=[500,780,1180];
['dim_date','dim_guest','dim_listing_history'].forEach((h,i)=>text(h,bx[i],420,40));
const tick45=x=>y=>{line(x-25,y-12,x-6,y+8,{strokeWidth:4.5});line(x-6,y+8,x+30,y-36,{strokeWidth:4.5});};
[['bookings',[1,1,1]],['tickets',[1,1,1]],['payments',[1,0,0]],['reviews',[1,0,0]]].forEach(([n,v],j)=>{const y=520+j*85;
  text(n,90,y,46,'start');v.forEach((t,i)=>t?tick45(bx[i])(y):text('via booking',bx[i],y,40,'middle',GREY));});
// two lists of cities
text('two lists of cities:',750,885,38,'middle',GREY);
rect(180,915,340,100);text('HCMC',350,980,48);
rect(930,915,430,100);text('Ho Chi Minh City',1145,980,44);
line(690,925,790,1005,{strokeWidth:5});line(790,925,690,1005,{strokeWidth:5});
text('two lists never match',750,1085,42);
const gy=1870,s=0.52,head=gy-790*s;
person(250,gy,{s,mood:'neutral',look:1});
person(1260,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('same guests, same homes, same days.',330,1250,{to:[265,head],size:44,maxW:400});
cBubble('so tickets use the same\ndimensions. one city,\none name.',1010,1270,{to:[1240,head],size:44,maxW:580});
cLabel('tuan',250-75*s,gy-200*s,{side:'left'});cLabel('an',1260+75*s,gy-200*s);
signature();
