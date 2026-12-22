// size: 1500x2000
// out: comics/snowflake/images/3-04-tags.png
// kit: tools/comic-kit.js
// Reader gets: put the masking policy on a tag, and every text column that carries the tag is protected.
cCaption('one table is easy. with hundreds, someone forgets a column. so an masks the tag.',150,{size:60});
// tag label
highlight(470,405,320,62);
line(450,400,520,370);line(450,480,520,510);line(520,370,810,370);line(520,510,810,510);line(810,370,810,510);line(450,400,450,480);
ell(485,440,22,22);text("PII = 'name'",650,452,44);
curve([[485,440],[450,560],[565,640],[585,700]],{strokeWidth:2.4});
text('CUSTOMERS_PII',60,660,42,'start');
const cw=[90,270,330,230],x=60,y=700;
rect(x,y,920,260,{strokeWidth:3});line(x,y+75,x+920,y+75,{strokeWidth:2.4});
let c=x;['ID','FIRST_NAME','LAST_NAME','EMAIL'].forEach((n,i)=>{text(n,c+cw[i]/2,y+52,38,'middle',GREY);
  if(i!=2)[135,185,235].forEach(d=>curve([[c+25,y+d],[c+cw[i]*0.4,y+d-7],[c+cw[i]*0.6,y+d+6],[c+cw[i]-25,y+d]],{stroke:GREY,strokeWidth:2}));
  c+=cw[i];if(i<3)line(c,y,c,y+260,{stroke:GREY,strokeWidth:1.8});});
[145,195,245].forEach(d=>text('***MASKED***',585,y+d,38));
// shield
curve([[812,440],[900,440],[962,430]],{strokeWidth:2.4});
curve([[950,360],[1130,325],[1310,360]]);curve([[950,360],[975,500],[1130,590]]);curve([[1310,360],[1285,500],[1130,590]]);
text('PII_TAG_MASK',1130,450,38);
// magnifying glass over EMAIL
ell(865,870,200,200,{strokeWidth:5});line(935,940,1040,1030,{strokeWidth:12});
lines(['SYSTEM$CLASSIFY','reads samples','and says: EMAIL'],1060,780,40,58);
const gy=1880,s=0.5,head=gy-790*s;

person(330,gy,{s,mood:'unsure',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cLabel('tuan',280,1690,{side:'left'});cLabel('an',1200,1690);
cBubble('and columns nobody thought about?',370,1215,{to:[330,head],size:44,maxW:440});
cBubble('SYSTEM$CLASSIFY\nsamples the data and\nsuggests what\u2019s personal.',1070,1205,{to:[1145,head],size:44,maxW:580});
signature();
