// size: 1500x2000
// out: comics/ingestion/images/4-08-four-checks.png
// kit: tools/comic-kit.js
// Reader gets: a run can succeed and still load bad data, so check the table after each load and name what failed.
cCaption('exit code 0, and still wrong. so an asks the table four questions.',130,{size:60,maxW:1100});
text('13 january: the last run loaded nothing. the table still holds day 2.',750,330,38,'middle',GREY);
const tick=(x,y)=>curve([[x-24,y],[x-6,y+20],[x+30,y-28]],{strokeWidth:5,roughness:0.8});
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
rect(40,370,1420,560);
text('name',70,435,40,'start',GREY); text('question',450,435,40,'start',GREY); text('result',1060,435,40,'start',GREY);
[470,585,700,815].forEach(y=>line(40,y,1460,y,{strokeWidth:2}));
[['row_count','as many rows as the source?','540, source 567',0],['unique_id','each id once?','',1],['listing_id_filled','never empty?','',1],['fresh','newest row under 24 hours old?','2020-01-11 22:20',0]]
 .forEach(([n,q,r,ok],i)=>{const y=542+i*115;text(n,70,y,38,'start');text(q,450,y,38,'start');if(r)text(r,1060,y,38,'start');(ok?tick:cross)(1415,y-12);});
highlight(455,990,590,80);
rect(420,970,660,120,{strokeWidth:2.4});
text('["row_count", "fresh"]',750,1048,48);
text('failed',320,1045,44,'middle',GREY);
const gy=1900,s=0.45,head=gy-790*s;
person(430,gy,{s,pose:'point',to:[580,1540],mood:'neutral',look:1});
person(1270,gy,{s,mood:'neutral',look:-1});
cBubble('yes. and now it tells us, before you ask.',300,1290,{to:[425,head],size:44,maxW:420});
cBubble('so the number on my screen is old?',1070,1250,{to:[1265,head],size:46,maxW:420});
cLabel('an',430-65*s,gy-380*s,{side:'left'});
cLabel('linh',1270-65*s,gy-380*s,{side:'left'});
signature();
