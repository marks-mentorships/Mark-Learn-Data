// size: 1200x900
// out: .shots/path-1.png
// Served as assets/drawings/path-1.webp: cwebp -q 60 -m 6 -resize 640 0 .shots/path-1.png -o assets/drawings/path-1.webp
// kit: tools/comic-kit.js
// Reader gets: step 1, an the analyst reads the analytics stack comic: data goes from the app to a dashboard.
text('read the comic',600,90,72);
// the page on the wall: the cover of the analytics stack comic, with fewer words
rect(480,140,670,645,{strokeWidth:3.6});
text('the analytics stack,',815,220,54);
text('drawn',815,280,54);
[['app',350],['crm',470],['csv',590]].forEach(([word,y])=>{rect(505,y,112,84,{strokeWidth:3});text(word,561,y+57,44);
  arrow([[625,y+42],[683,476+(y-470)*0.25]],{strokeWidth:2.6});});
cyl(690,390,222,190);
text('warehouse',801,505,37);
arrow([[920,485],[977,485]],{stroke:BLUE,strokeWidth:4});
rect(985,395,140,180,{strokeWidth:3});
[[1005,50],[1040,85],[1075,125]].forEach(([x,h])=>rect(x,562-h,24,h,{strokeWidth:2.6}));
text('from app to dashboard',815,735,48);
person(200,840,{s:0.72,pose:'point',look:1,mood:'happy',to:[490,500]});
text('an,',275,690,46,'start');text('analyst',275,745,46,'start');
signature();
