// size: 1500x2000
// out: comics/data-modeling/images/1-02-three-joins.png
// kit: tools/comic-kit.js
// Reader gets: a simple question about cities needs three joins in the app’s tables, and everybody writes those joins again.
cCaption('linh asks a simple question. the answer is spread over four tables.',150,{size:64,maxW:1200});
const y=520,bw=270,gap=100,bx=i=>60+i*(bw+gap);
highlight(bx(0)+22,y+165,226,56);
[['app.bookings',['listing_id','amount_vnd']],['app.listings',['city_id']],['app.cities',['city_name','country_code']],['app.countries',['country_name']]]
.forEach(([n,cols],i)=>{const x=bx(i);rect(x,y,bw,250,{strokeWidth:3});line(x,y+80,x+bw,y+80,{strokeWidth:2.4});
  text(n,x+bw/2,y+54,38);cols.forEach((c,j)=>text(c,x+bw/2,y+142+j*68,38));
  if(i<3){arrow([[x+bw+6,y+125],[x+bw+50,y+120],[x+bw+gap-6,y+125]],{strokeWidth:3});text('join '+(i+1),x+bw+gap/2,y-22,38);}});
ell(bx(3)+bw/2,y+130,290,84,{stroke:BLUE,strokeWidth:3.6,roughness:0.8});
cCaption('good for the app: each fact is stored once',870,{size:44,color:GREY});
const gy=1860,s=0.65,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1260,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('revenue per city, please. with the country name.',390,1110,{to:[235,head-6],size:46,maxW:440});
cBubble('three joins. and everyone writes them again, each in their own way.',1060,1100,{to:[1260,head-6],size:44,maxW:500});
cLabel('linh',230-80*s,gy-300*s,{side:'left'});cLabel('an',1260+80*s,gy-300*s);
signature();
