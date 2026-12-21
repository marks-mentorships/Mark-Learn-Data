// size: 2000x1125
// out: decks/analytics-stack/images/03-ch1.png
// Reader gets: chapter 1 is "the big picture", and here are the slide topics it covers and where it sits among the four chapters.
text('chapter 1',90,135,64,'start',GREY);
highlight(70,178,800,118);   // violet swipe under the name
text('the big picture',90,265,110,'start');
text('in this chapter',90,385,42,'start',GREY);
const items=["every stack does three jobs","what\u2019s inside an app","example: one booking","start simple: a read replica","the modern analytics stack"];
const per=items.length>6?Math.ceil(items.length/2):items.length;
items.forEach((s,i)=>{const col=Math.floor(i/per),r=i%per,x=90+col*690,y=460+r*62;
  curve([[x,y-14],[x+9,y-3],[x+24,y-30]],{strokeWidth:3.2});
  text(s,x+50,y,40,'start');});

  // tiny app -> warehouse -> chart
  const dy=330;
  rect(1480,dy-70,120,140,{strokeWidth:3}); rect(1500,dy-45,80,12,{strokeWidth:2}); line(1500,dy-10,1580,dy-10,{strokeWidth:2}); line(1500,dy+15,1560,dy+15,{strokeWidth:2}); ell(1540,dy+48,18,18,{strokeWidth:2});
  arrow([[1612,dy],[1640,dy-12],[1668,dy]],{strokeWidth:3});
  cyl(1680,dy-80,110,160);
  arrow([[1802,dy],[1830,dy-12],[1858,dy]],{strokeWidth:3});
  rect(1860,dy-70,70,140,{strokeWidth:3});
  [[1874,40],[1892,80],[1910,55]].forEach(([x,h])=>rect(x-5,dy+55-h,12,h,{fill:'#999',fillStyle:'hachure',hachureGap:6,strokeWidth:2}));
// mini-map of the four chapters
const maps=["1 big picture","2 centralizing","3 modeling","4 using data"];
maps.forEach((s,i)=>{const x=90+i*360;rect(x,880,320,90,{strokeWidth:2.8});text(s,x+160,940,40);
});
ell(90+(1-1)*360+160,925,372,140,{stroke:BLUE,strokeWidth:3.4});
signature();
