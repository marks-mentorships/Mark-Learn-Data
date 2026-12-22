// size: 1500x2000
// out: comics/spark/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about learning spark: one big pile of data is cut into pieces, and many workers handle the pieces at once.
for(let i=0;i<8;i++)rect(470,400-i*42,360,36,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});
text('events',870,260,50,'start');text('about 20 GB',870,325,50,'start');
highlight(590,645,330,110);
text('learn spark,',750,600,112); text('drawn',750,735,112);
text('a comic in four chapters',750,840,56,'middle',GREY);
for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=330+c*290,y=920+r*150;rect(x,y,250,110);text('partition',x+125,y+70,44);}
arrow([[455,330],[220,450],[150,720],[200,880],[320,960]],{stroke:BLUE,strokeWidth:3.4});
[[90,'a'],[600,'b']].forEach(([x])=>{rect(x,1460,430,260);text('executor',x+215,1530,52);
  rect(x+45,1580,150,90,{strokeWidth:2.2});rect(x+235,1580,150,90,{strokeWidth:2.2});});
arrow([[455,1190],[375,1310],[305,1445]]);arrow([[735,1190],[610,1320],[430,1445]]);arrow([[1010,1190],[930,1320],[820,1445]]);
person(1270,1800,{s:0.5,pose:'point',look:-1,mood:'happy',to:[1060,1600]});
text('an',1270,1875,50);
signature();
