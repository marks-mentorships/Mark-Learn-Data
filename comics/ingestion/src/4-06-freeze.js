// size: 1500x2000
// out: comics/ingestion/images/4-06-freeze.png
// kit: tools/comic-kit.js
// Reader gets: by default dlt accepts every surprise, so a schema contract says which changes must stop the load.
cCaption('booking 577 arrives with an amount of n/a. what does dlt do?',120,{size:60,maxW:1200});
text('default: evolve',60,310,48,'start');
text('raw.bookings',410,375,40);
rect(60,395,700,150); line(60,470,760,470,{strokeWidth:2.4});
[240,440].forEach(x=>line(x,395,x,545,{strokeWidth:2}));
[['id','577',150],['amount','NULL',340],['amount__v_text','n/a',600]].forEach(([h,v,x])=>{text(h,x,447,38);text(v,x,523,38);});
lines(['a new column,','and nobody','was told'],800,420,40,52,'start',GREY);
line(60,590,1440,590,{strokeWidth:1.4,stroke:GREY});
text('with a contract',60,660,48,'start');
highlight(972,697,160,60);
text('schema_contract={"data_type": "freeze"}',750,740,42);
// stop sign
const P=[[120,800],[210,800],[273,863],[273,953],[210,1016],[120,1016],[57,953],[57,863]];
P.forEach((p,i)=>line(...p,...P[(i+1)%8],{strokeWidth:5}));
text('stop',165,928,60);
rect(310,830,1140,160,{strokeWidth:2.4});
text("Can't add variant column `amount__v_text` for",340,895,38,'start');
text('table `bookings` because `data_types` are frozen.',340,955,38,'start');
lines(['nothing of that load goes in.','clear it with abort-packages before the next run.'],750,1052,40,52,'middle',GREY);
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,mood:'unsure',look:-1});
cBubble('yes. new columns may come. a broken amount may not.',430,1315,{to:[235,head],size:44,maxW:460});
cBubble('you want it to stop?',1090,1275,{to:[1265,head],size:46,maxW:380});
cLabel('an',230+65*s,gy-380*s);
cLabel('tuan',1270-65*s,gy-380*s,{side:'left'});
signature();
