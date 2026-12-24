// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-03-inmon-the-middle-first.png
// kit: tools/comic-kit.js
// Reader gets: Inmon first brings every source into one central warehouse in third normal form (3NF): each guest, home and booking is stored once for the whole company.
// tbI(x,y,name,cols,row): a name, a header row, a line, one row. cols = [[header,dx],...]
const tbI=(x,y,w,name,cols,row)=>{text(name,x,y-6,44,'start');rect(x,y+20,w,130,{strokeWidth:3});line(x,y+84,x+w,y+84,{strokeWidth:2.4});
  cols.forEach(([h,dx,a],i)=>{text(h,x+dx,y+61,38,a||'start',GREY);text(row[i],x+dx,y+132,40,a||'start');});};
cCaption('Inmon: first build the middle, for the whole company.',150,{size:64,maxW:1100});
[['the app','Jia Koh',370],['payments','KOH JIA',640],['help desk','jia k.',910]].forEach(([n,v,y])=>{
  rect(60,y,340,200,{strokeWidth:3});line(60,y+76,400,y+76,{strokeWidth:2.4});text(n,230,y+54,42,'middle',GREY);text(v,230,y+152,54);
  arrow([[415,y+100],[490,y+105+(740-y-100)*0.12],[575,y+100+(740-y-100)*0.3]],{strokeWidth:3.4});});
lines(['three spellings,','made up'],230,1165,38,50,'middle',GREY);
cyl(600,320,840,960);
text('one central warehouse',1020,430,46);
highlight(652,667,736,62);
tbI(650,580,740,'guests',[['id',20],['name',110],['country',500]],['5','Jia Koh','SG']);
tbI(650,800,740,'listings',[['id',20],['title',110],['city id',500]],['2','Lake View Studio','1']);
tbI(650,1020,740,'bookings',[['id',20],['guest',140],['listing',310],['amount',720,'end']],['44','5','2','1,500,000']);
text('third normal form: every fact is stored once',1020,1350,38);
const gy=1870,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('three spellings go in.\none guest comes out.',680,1515,{to:[225,head+50],size:46,maxW:700});
cBubble('so every team means\nthe same guest.',850,1775,{to:[1215,head+70],size:44,maxW:700});
cLabel('tuan',170+70*s,gy-160*s);cLabel('linh',1270+75*s,gy-200*s);
signature();
