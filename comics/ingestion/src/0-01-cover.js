// size: 1500x2000
// out: comics/ingestion/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about carrying data from its sources into a warehouse, every day.
text('data ingestion,',750,260,120); text('drawn',750,400,120);
text('a comic in four chapters',750,500,50,'middle',GREY);
rect(90,700,460,130); text('booking API',320,782,52);
const paper=(x,y,w,h,n)=>{rect(x,y,w,h,{strokeWidth:2.8});line(x+w-40,y,x+w,y+40,{strokeWidth:2});text(n,x+w/2,y+h/2+14,38);};
paper(90,960,460,130,'listings.csv');
paper(90,1220,500,130,'payments_2020-01-10.jsonl');
cyl(1040,760,360,540); text('warehouse',1220,1080,56);
arrow([[560,760],[800,720],[1030,860]]);
arrow([[560,1025],[800,1030],[1030,1040]]);
arrow([[600,1285],[830,1270],[1030,1180]]);
rect(590,660,430,66,{strokeWidth:2.2,fill:'#fff',fillStyle:'solid'});
highlight(575,648,460,90);
text('44 | 5 | 2 | 2020-01-04',805,706,38);
const gy=1750,s=0.55;
person(800,gy,{s,pose:'point',mood:'happy',look:1,to:[1050,1300]});
cLabel('an',800-70*s,gy-380*s,{side:'left'});
signature();
