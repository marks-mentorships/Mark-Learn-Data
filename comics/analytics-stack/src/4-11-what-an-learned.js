// size: 1500x2000
// out: comics/analytics-stack/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's key ideas: metrics drift, one definition per metric, the modeling-layer question, the arc to self-service, and maturity.
text('chapter 4',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
const c4items=['metrics drift: same metric, different numbers',
  'define each metric once, share it everywhere','ask any BI tool: does it have a modeling layer?','ad-hoc, then dashboards, then self-service','questions grow: reporting, insights, predictions'];
highlight(110,515,1150,80);
c4items.forEach((t,i)=>{const y=420+i*150;ell(95,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,130,y,50,'start');});
const gy=1800,s=0.6,head=gy-790*s;
person(750,gy,{s,pose:'wave',mood:'happy'});
cBubble('one number. everyone agrees.',1120,1200,{to:[770,head],size:46,maxW:420});
text('an',750,gy+90,56);
signature();
