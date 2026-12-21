// size: 1500x2000
// out: comics/analytics-stack/images/4-02-everyone-wants-numbers.png
// kit: tools/comic-kit.js
// Reader gets: the warehouse and models are done, the company has grown, and two new team leads want dashboards from an.
cCaption('the company has grown. two new team leads want numbers from an\u2019s warehouse.',170,{size:64});
const gy=1560,s=0.78,head=gy-790*s;
person(270,gy,{s,pose:'wave',mood:'happy',look:1});
person(750,gy,{s,pose:'rest',mood:'happy'});
person(1230,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('the models are ready. on it!',750,430,{to:[760,head],size:46,maxW:340});
cBubble('marketing needs a revenue dashboard.',310,710,{to:[290,head],size:44,maxW:360});
cBubble('sales needs one too, by friday.',1190,730,{to:[1215,head],size:44,maxW:360});
[[270,'hoa','marketing lead'],[750,'an','analyst'],[1230,'bao','sales lead']].forEach(([x,n,r])=>{
  text(n,x,gy+110,64);text(r,x,gy+175,46,'middle',GREY);});
signature();
