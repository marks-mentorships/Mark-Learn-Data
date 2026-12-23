// size: 1500x2000
// out: comics/dashboards/images/4-04-three-bad-days.png
// kit: tools/comic-kit.js
// Reader gets: to reconcile is to compare saved numbers with the source, day by day, and list every day that differs.
const tick=(x,y)=>{line(x-24,y,x-6,y+20,{strokeWidth:5,roughness:0.8});line(x-6,y+20,x+30,y-26,{strokeWidth:5,roughness:0.8});};
const nope=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5,roughness:0.8});line(x+22,y-22,x-22,y+22,{strokeWidth:5,roughness:0.8});};
cCaption('an old dashboard saved its daily totals. an compares each day with the source.',150,{size:58,maxW:1380});
rect(60,340,1380,380);line(60,430,1440,430,{strokeWidth:2.4});[390,640,890].forEach(x=>line(x,340,x,720,{strokeWidth:1.4,stroke:GREY}));
text('day',90,400,40,'start',GREY);text('source',615,400,40,'end',GREY);text('saved',865,400,40,'end',GREY);text('what happened',920,400,40,'start',GREY);
[['2026-01-20','41,280','82,560','counted twice'],['2026-02-14','41,660','NULL','the load never ran'],['2026-03-09','27,637','32,758','pending counted too']].forEach((r,j)=>{const y=500+j*90;
  text(r[0],90,y,44,'start');text(r[1],615,y,44,'end');text(r[2],865,y,44,'end');text(r[3],920,y,42,'start',GREY);});
highlight(720,795,395,68);
text('WHERE s.source_revenue IS DISTINCT FROM d.revenue;',W/2,845,44);
[[920,'41660 <> NULL','gives NULL','row lost',nope],[1100,'41660 IS DISTINCT FROM NULL','gives true','row found',tick]].forEach(([y,a,b,c,m])=>{
  rect(200,y,1100,150,{strokeWidth:2.6});text(a,240,y+65,44,'start');text(b,240,y+120,42,'start',GREY);text(c,1140,y+95,42,'end');m(1215,y+80);});
const gy=1890,s=0.55,head=gy-790*s;
person(170,gy,{s,pose:'think',mood:'neutral',look:1});
person(1300,gy,{s,pose:'point',to:[1150,1535],mood:'neutral',look:-1});
cBubble('90 days, three of them wrong.',870,1400,{to:[1270,head],size:48,maxW:460});
cBubble('february 14. the load never ran. sorry.',620,1700,{to:[215,head+10],size:48,maxW:500});
text('tuan',170,1950,44);cLabel('an',1250,1780,{side:'left'});
signature();
