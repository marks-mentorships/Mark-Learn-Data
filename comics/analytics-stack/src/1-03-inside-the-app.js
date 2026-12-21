// size: 1500x2000
// out: comics/analytics-stack/images/1-03-inside-the-app.png
// kit: tools/comic-kit.js
// Reader gets: an app has a front end, a back end and an app database, and the data analysts need lives in the app db.
cCaption('where does the data live? tuan shows an what is inside the app.',170,{size:64});
// front end
frame(70,360,320,280,'browser');
text('listing 2',230,505,46);rect(155,535,150,62,{strokeWidth:2.6});text('book',230,578,42);
// back end
rect(600,360,360,280);
lines(['GET /listings','POST /bookings','check, then save'],625,440,38,72);
// app db
highlight(1095,340,360,330);
cyl(1120,360,310,290);
text('app db',1275,485,48);lines(['users','listings','bookings'],1275,540,38,40,'middle',GREY);
// arrows
arrow([[402,455],[495,440],[590,458]]);text('request',495,420,38);
arrow([[590,560],[495,578],[402,560]]);text('response',495,628,38);
arrow([[970,455],[1040,440],[1110,458]]);text('write',1040,420,38);
arrow([[1110,560],[1040,578],[970,560]]);text('read',1040,628,38);
// labels
[[230,'front end','what you see and click','browser or phone app'],[780,'back end','the rules, on a server','python, java, node...'],
 [1275,'app database','stores every record','MySQL, Postgres']].forEach(([x,a,b,c])=>{text(a,x,725,54);text(b,x,780,38,'middle',GREY);text(c,x,825,38,'middle',GREY);});
// people
const gy=1810,s=0.62,head=gy-790*s;
person(370,gy,{s,pose:'point',to:[370+210*s,gy-660*s],mood:'happy',look:1});
person(1130,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('it all lands in the app db: users, listings, bookings.',440,1055,{to:[380,head],size:46,maxW:460});
cBubble('so analytics data starts there?',1080,1070,{to:[1125,head],size:46,maxW:380});
cLabel('tuan',370-70*s,gy-380*s,{side:'left'});
cLabel('an',1130+70*s,gy-380*s);
signature();
