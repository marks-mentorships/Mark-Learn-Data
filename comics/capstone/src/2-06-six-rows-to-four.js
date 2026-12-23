// size: 1500x2000
// out: comics/capstone/images/2-06-six-rows-to-four.png
// kit: tools/comic-kit.js
// Reader gets: clean the values first and remove duplicates after, or the typing mistake stays as an extra row.
cCaption('the sales team types the city sheet by hand. it has hanoi three times.',130,{size:60});
text('raw.city_sheet',340,330,46); text('stg_cities',1110,330,46);
const head3=(x)=>{['city','region','commission_pct'].forEach((h,i)=>text(h,x+[0,175,340][i],400,38,'start'));
  line(x-10,420,x+630,420,{strokeWidth:2.2});};
head3(40); head3(800);
const row=(x,y,r)=>r.forEach((v,i)=>text(v,x+[0,175,340][i],y,38,'start'));
[['Hanoi','North','12.5'],['Hanio','North','12,5'],['Hanoi','North','12.5'],['Da Nang','Central','10'],['Hoi An','Central','9,5'],[' Saigon','South','11']]
  .forEach((r,i)=>row(40,485+i*70,r));
highlight(788,520,520,62);
[['Da Nang','Central','10.0'],['Hanoi','North','12.5'],['Hoi An','Central','9.5'],['Saigon','South','11.0']].forEach((r,i)=>row(800,495+i*70,r));
[485,555,625].forEach(y=>line(480,y-12,785,553,{strokeWidth:3}));
let y=frame(120,900,1260,480,'editor','stg_cities.sql');
[['select distinct',0],["case trim(city) when 'Hanio' then 'Hanoi'",1],['else trim(city) end as city,',2],['region,',1],["cast(replace(commission_pct, ',', '.')",1],['as decimal(4, 1)) as commission_pct',2],["from {{ source('raw', 'city_sheet') }}",0]]
  .forEach(([s,n],i)=>text(s,170+n*40,y+55+i*54,40,'start'));
const gy=1825,s=0.5,head=gy-790*s;
person(140,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1360,gy,{s,pose:'rest',mood:'happy',look:-1});
text('bao',140,gy+65,48); text('an',1360,gy+65,48);
cBubble('hanio. sorry. it was late.',540,1515,{to:[160,head-5],size:46,maxW:380});
cBubble('fix first, then distinct. six rows become four.',965,1735,{to:[1340,head-5],size:44,maxW:560});
signature();
