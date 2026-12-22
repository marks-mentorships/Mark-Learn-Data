// size: 1500x2000
// out: comics/spark/images/4-02-one-text-column.png
// kit: tools/comic-kit.js
// Reader gets: aggregating a text column makes spark sort the rows first; with only numbers to add up it can use a faster hash table.
cCaption('one text column makes the whole aggregation slower',150,{size:64});
text('events.groupBy("city")',W/2,350,48);
text('before',370,420,46,'middle',GREY); text('after',1130,420,46,'middle',GREY);
lines(['.agg(sum("seconds"),','     min("device"))'],160,495,42,64);
ell(367,546,330,82,{stroke:BLUE,strokeWidth:3.4});
lines(['.agg(sum("seconds"))'],920,495,42);
const box=(x,y,n)=>{rect(x-210,y,420,64,{strokeWidth:2.8});text(n,x,y+45,42);};
const stack=(x,names)=>names.forEach((n,i)=>{box(x,610+i*80,n);if(i)line(x,610+i*80-16,x,610+i*80,{strokeWidth:2.4});});
highlight(152,610+4*80-5,436,74);
stack(370,['SortAggregate','Sort','Exchange','SortAggregate','Sort','FileScan']);
stack(1130,['HashAggregate','Exchange','HashAggregate','FileScan']);
text('sort, then add up',370,1135,46,'middle',GREY);
text('a table of running totals',1130,960,46,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(330,gy,{s,pose:'think',look:1}); person(1130,gy,{s,mood:'happy',look:-1});
cLabel('tuan',280,gy-160,{side:'left'}); cLabel('an',1180,gy-160);
cBubble('did anyone need the device?',420,1290,{to:[335,head],size:48,maxW:420});
cBubble('no. so out it goes, and both sorts go too.',1090,1290,{to:[1130,head],size:48,maxW:500});
signature();
