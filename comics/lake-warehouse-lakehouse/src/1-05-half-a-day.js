// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-05-half-a-day.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: a folder has no "all or nothing". when a job stops after three of five files, a reader counts half a day.
cCaption('tidy names do not help here. tuan\u2019s job stops after three of five files.',140,{size:62,maxW:1200});
const c=frame(330,320,840,250,'editor');
text('how many bookings are in the folder?',750,c+62,44);
highlight(650,c+84,200,84);text('239',750,c+154,84);
lWave(0,1500,720);
arrow([[750,850],[752,720],[750,585]],{strokeWidth:3.2});
lFolder(80,880,1340,410,'bookings/');
lFile(115,915,330,340,['until 6 april','236 bookings'],{size:44});
[237,238,239,240,241].forEach((id,i)=>{const x=490+(i%3)*300,y=i<3?915:1105;
  lFile(x,y,270,150,i<3?['7 april','booking '+id]:['not written','booking '+id],{size:42,dash:i>2});});
line(1115,1130,1215,1230,{strokeWidth:6,stroke:BLUE});line(1215,1130,1115,1230,{strokeWidth:6,stroke:BLUE});
text('stop',1300,1197,48,'middle',BLUE);
const gy=1850,s=0.55,head=gy-790*s;
person(160,gy,{s,mood:'unsure',look:1});
person(1270,gy,{s,mood:'unsure',look:-1});
cBubble('239? is the 7th in there or not?',560,1450,{to:[195,head-2],size:48,maxW:440});
cBubble('only part of it. 236 or 241 would be right.',875,1712,{to:[1215,head+20],size:48,maxW:440});
cLabel('linh',160+75*s,gy-200*s);cLabel('tuan',1270+55*s,gy-200*s);
text('a made-up job: one booking in each new file',590,1940,40,'middle',GREY);
signature();
