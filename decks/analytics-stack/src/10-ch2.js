// size: 2000x1125
// out: decks/analytics-stack/images/10-ch2.png
// Reader gets: chapter 2 is "centralizing data", and here are the slide topics it covers and where it sits among the four chapters.
text('chapter 2',90,135,64,'start',GREY);
highlight(70,178,870,118);   // violet swipe under the name
text('centralizing data',90,265,110,'start');
text('in this chapter',90,385,42,'start',GREY);
const items=["three kinds of sources","incremental load","OLTP vs OLAP","row vs column storage","the data warehouse","the data lake","ETL vs ELT","transformation","table, view, materialized view","the DAG"];
const per=items.length>6?Math.ceil(items.length/2):items.length;
items.forEach((s,i)=>{const col=Math.floor(i/per),r=i%per,x=90+col*690,y=460+r*62;
  curve([[x,y-14],[x+9,y-3],[x+24,y-30]],{strokeWidth:3.2});
  text(s,x+50,y,40,'start');});

  cyl(1620,300,200,250);
  arrow([[1500,170],[1560,230],[1640,300]],{strokeWidth:3});
  arrow([[1720,120],[1722,190],[1720,275]],{strokeWidth:3});
  arrow([[1900,170],[1850,230],[1800,300]],{strokeWidth:3});
  arrow([[1500,480],[1550,450],[1600,440]],{strokeWidth:3});
  arrow([[1900,480],[1860,450],[1835,440]],{strokeWidth:3});
// mini-map of the four chapters
const maps=["1 big picture","2 centralizing","3 modeling","4 using data"];
maps.forEach((s,i)=>{const x=90+i*360;rect(x,880,320,90,{strokeWidth:2.8});text(s,x+160,940,40);
});
ell(90+(2-1)*360+160,925,372,140,{stroke:BLUE,strokeWidth:3.4});
signature();
