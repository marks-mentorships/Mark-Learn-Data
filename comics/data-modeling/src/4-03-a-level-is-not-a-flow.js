// size: 1500x2000
// out: comics/data-modeling/images/4-03-a-level-is-not-a-flow.png
// kit: tools/comic-kit.js
// Reader gets: nights add up over months, but a level such as "reviews so far" does not; over time you take the last value.
cCaption('nights add up over three months. reviews so far do not.',150,{size:64,maxW:1100});
text('listing 8, Train Street Flat',60,400,44,'start');
highlight(1268,612,90,70);
const xs=[80,570,810,1030,1370];
rect(50,440,1400,280);line(50,530,1450,530,{strokeWidth:2.4});line(50,605,1450,605,{stroke:'#aaa',strokeWidth:1.6});line(1070,440,1070,720,{strokeWidth:2});
['January','February','March','quarter'].forEach((h,i)=>text(h,xs[i+1],500,40,'end',GREY));
text('nights_booked',xs[0],583,42,'start');['18','6','17'].forEach((v,i)=>text(v,xs[i+1],583,46,'end'));
text('reviews_to_date',xs[0],663,42,'start');['2','5','11'].forEach((v,i)=>text(v,xs[i+1],663,46,'end'));
const tick43=(x,y)=>{line(x,y,x+16,y+18,{strokeWidth:4});line(x+16,y+18,x+48,y-26,{strokeWidth:4});};
text('41',1180,583,46);tick43(1230,567);
text('18',1150,663,46);line(1115,662,1185,635,{strokeWidth:4});
text('11',1312,663,46);tick43(1365,645);
// bars that grow: 2 inside 5 inside 11
const base43=1030,u=22;
[[570,[2]],[770,[2,5]],[970,[2,5,11]]].forEach(([x,lv])=>{const n=lv[lv.length-1];rect(x-60,base43-n*u,120,n*u,{strokeWidth:3});
  lv.slice(0,-1).forEach(k=>line(x-60,base43-k*u,x+60,base43-k*u,{strokeWidth:2.4}));
  text(String(n),x,base43-n*u-16,40);});
line(480,base43,1060,base43);
text('over homes you may add them. over months, take the last one.',750,1085,40,'middle',GREY);
const gy=1870,s=0.52,head=gy-790*s;
person(260,gy,{s,pose:'think',mood:'unsure',look:1});
person(1230,gy,{s,mood:'happy',look:-1});
cBubble('18 reviews?',360,1265,{to:[275,head],size:50,maxW:400});
cBubble('11. march already holds january and february.',1040,1250,{to:[1215,head],size:46,maxW:600});
cLabel('hoa',260-75*s,gy-200*s,{side:'left'});cLabel('an',1230+75*s,gy-200*s);
signature();
