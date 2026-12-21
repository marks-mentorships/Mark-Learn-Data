// size: 1500x2000
// out: comics/analytics-stack/images/1-07-sql-vs-nosql.png
// kit: tools/comic-kit.js
// Reader gets: a nosql app stores nested documents, BI tools speak sql, so that data must be copied into sql first.
cCaption('our app db is MySQL: rows in tables. some apps store documents instead.',170,{size:62});
// sql: a row with fixed columns
text('sql db',90,370,54,'start');text('postgres, mysql',270,370,40,'start',GREY);
const tx=[90,190,380,590,830];
rect(90,395,740,125);line(90,455,830,455,{strokeWidth:2.4});tx.slice(1,4).forEach(x=>line(x,395,x,520,{strokeWidth:2}));
['id','user_id','listing_id','created_at'].forEach((h,i)=>text(h,(tx[i]+tx[i+1])/2,438,38));
['44','5','2','2020-01-04'].forEach((v,i)=>text(v,(tx[i]+tx[i+1])/2,502,42));
text('a row: fixed columns',90,575,40,'start',GREY);
// nosql: a nested document
text('nosql db',90,670,54,'start');text('mongodb, cassandra',330,670,40,'start',GREY);
highlight(150,792,610,62);
rect(90,700,800,230);
lines(['{ _id: 44, listing: 2,','  user: { id: 5, name: "mai" },','  created: "2020-01-04" }'],120,770,42,65);
text('a document: nested, can differ',90,985,40,'start',GREY);
// nosql app db straight to a BI tool: crossed out
cyl(1040,380,200,140);text('app db',1140,470,42);text('nosql',1140,560,38,'middle',GREY);
arrow([[1140,585],[1152,640],[1140,700]],{stroke:GREY});
line(1100,615,1180,675,{strokeWidth:3.6,roughness:0.8});line(1180,615,1100,675,{strokeWidth:3.6,roughness:0.8});
lines(['BI tools','speak sql'],1205,630,38,40,'start',GREY);
const ct=frame(1010,715,260,200,'editor');
[[1045,45],[1095,85],[1145,60],[1195,100]].forEach(([x,h])=>rect(x,895-h,34,h,{fill:INK,fillStyle:'hachure',hachureGap:8,strokeWidth:2}));
text('BI tool',1140,970,40);
// people
const gy=1880,s=0.55,head=gy-790*s;
person(400,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1100,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('with mongodb, a replica wouldn\u2019t help you.',420,1200,{to:[405,head],size:44,maxW:480});
cBubble('then i\u2019d copy it into a sql warehouse first.',1110,1200,{to:[1105,head],size:44,maxW:480});
cLabel('tuan',400-70*s,gy-380*s,{side:'left'});
cLabel('an',1100+70*s,gy-380*s);
signature();
