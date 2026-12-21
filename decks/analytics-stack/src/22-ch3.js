// size: 2000x1125
// out: decks/analytics-stack/images/22-ch3.png
// Reader gets: chapter 3 is "data modeling", and here are the slide topics it covers and where it sits among the four chapters.
text('chapter 3',90,135,64,'start',GREY);
highlight(70,178,715,118);   // violet swipe under the name
text('data modeling',90,265,110,'start');
text('in this chapter',90,385,42,'start',GREY);
const items=["the analyst bottleneck","the modeling layer","model vs table","lineage","kimball\u2019s four steps","facts, dimensions, star schema","grain","the date dimension","slowly changing dimensions","snapshots","model just in time"];
const per=items.length>6?Math.ceil(items.length/2):items.length;
items.forEach((s,i)=>{const col=Math.floor(i/per),r=i%per,x=90+col*690,y=460+r*62;
  curve([[x,y-14],[x+9,y-3],[x+24,y-30]],{strokeWidth:3.2});
  text(s,x+50,y,40,'start');});

  const cx=1700,cy=330;
  [[-150,-130],[150,-130],[-150,130],[150,130]].forEach(([dx,dy])=>{line(cx,cy,cx+dx*0.62,cy+dy*0.62,{strokeWidth:2.6});rect(cx+dx-55,cy+dy-45,110,90,{strokeWidth:3});});
  rect(cx-85,cy-60,170,120,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});
  [-25,5,35].forEach(y=>line(cx-60,cy+y,cx+60,cy+y,{strokeWidth:2,stroke:GREY}));
// mini-map of the four chapters
const maps=["1 big picture","2 centralizing","3 modeling","4 using data"];
maps.forEach((s,i)=>{const x=90+i*360;rect(x,880,320,90,{strokeWidth:2.8});text(s,x+160,940,40);
});
ell(90+(3-1)*360+160,925,372,140,{stroke:BLUE,strokeWidth:3.4});
signature();
