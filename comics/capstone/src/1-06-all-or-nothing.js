// size: 1500x2000
// out: comics/capstone/images/1-06-all-or-nothing.png
// kit: tools/comic-kit.js
// Reader gets: a transaction loads all three files or none, because half-new data is worse than old data.
cCaption('three files arrive, two are broken.\nwhat is left in the warehouse?',140,{size:60});
const cx=[800,1030,1300];
['listings','users','city_sheet'].forEach((h,i)=>text(h,cx[i],360,44,'middle',GREY));
line(50,385,1450,385);
highlight(765,490,70,62);
[['before',450,['120','1500','6']],['one by one, then an error',535,['10','1500','6']],['in one transaction',620,['120','1500','6']]].forEach(([n,y,v])=>{
  text(n,60,y,44,'start');v.forEach((t,i)=>text(t,cx[i],y,44));});
ell(800,520,110,76,{strokeWidth:3});
curve([[1400,605],[1415,625],[1448,585]],{strokeWidth:5,roughness:0.8});
text('listings.csv was cut to 10 rows. the city sheet lost a column.',W/2,700,40,'middle',GREY);
const ty=frame(200,750,1100,440,'editor');
[[0,'con.execute("begin")'],[0,'try:'],[1,'...  # check and load the three files'],[0,'except Exception:'],[1,'con.execute("rollback")'],[1,'raise'],[0,'con.execute("commit")']]
  .forEach(([d,l],i)=>text(l,260+d*40,ty+52+i*47,40,'start'));
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'neutral',look:1});person(1150,gy,{s,mood:'happy',look:-1});
text('tuan',230,gy+75,46);text('an',1150,gy+75,46);
cBubble('old numbers agree with each other. mixed numbers lie.',460,1360,{to:[240,head],size:44,maxW:640});
cBubble('so: all three, or none.',1135,1350,{to:[1148,head],size:44,maxW:380});
signature();
