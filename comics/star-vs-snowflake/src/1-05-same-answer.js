// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-05-same-answer.png
// kit: tools/comic-kit.js
// Reader gets: revenue by country of the home takes one join in the star and three joins in the snowflake. The numbers are the same.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.34,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svTick=(x,y,k=1)=>{curve([[x,y],[x+14*k,y+20*k],[x+22*k,y+26*k]],{strokeWidth:5});curve([[x+22*k,y+26*k],[x+40*k,y-8*k],[x+68*k,y-34*k]],{strokeWidth:5});};
const svCross=(x,y,r=22)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x+r,y-r,x-r,y+r,{strokeWidth:5});};
cCaption('the same question runs on both plans.',150,{size:64,maxW:1300});
const S='SELECT country_name, sum(amount_vnd)',E=["WHERE state = 'checked_out'",'GROUP BY country_name;'];
frame(60,230,930,390,'editor','star');
lines([S,'FROM fct_bookings','JOIN dim_listing USING (listing_id)',...E],95,360,42,57);
frame(60,665,930,505,'editor','snowflake');
lines([S,'FROM fct_bookings','JOIN dim_listing USING (listing_id)','JOIN dim_city USING (city_id)','JOIN dim_country USING (country_code)',...E],95,795,42,57);
// how many joins
line(994,465,1088,465);svHouse(1090,410,150,110,80);text('one join',1165,590,52);text('1',1165,488,64);
line(994,925,1044,925);
svHouse(1045,880,100,90,50);svCity(1185,880,100,90,56);svFlag(1325,880,100,90,64);
line(1146,925,1184,925);line(1286,925,1324,925);['1','2','3'].forEach((n,i)=>text(n,1095+i*140,944,56));
text('three joins',1235,1045,52);
// one result
highlight(300,1465,900,250);
rect(280,1340,940,390,{strokeWidth:3.4});line(280,1445,1220,1445,{strokeWidth:2.8});
text('country_name',320,1410,46,'start',GREY);text('revenue',1180,1410,46,'end',GREY);
[['Vietnam','968,100,000'],['Singapore','25,650,000']].forEach(([a,b],i)=>{text(a,320,1550+i*115,72,'start');text(b,1180,1550+i*115,72,'end');});
text('the same answer, both times',750,1275,54);
text('revenue: finished stays, by the country of the home, in VND',750,1800,42,'middle',GREY);
signature();
