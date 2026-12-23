// size: 1500x2000
// out: comics/ingestion/images/4-02-hello-dlt.png
// kit: tools/comic-kit.js
// Reader gets: dlt is a Python library that takes your rows, works out the tables and types, and loads them, nested data included.
cCaption('tuan shows an a library that does this job: dlt.',140,{size:62,maxW:1150});
const y=frame(150,270,1200,150,'editor','python');
text('pipeline.run(rows, table_name="bookings")',750,y+55,46);
rect(60,450,1380,150,{strokeWidth:2.4});
text('{"id": 5, "contact": {"country": "FR", "language": "fr"},',100,512,40,'start');
text('"extras": [{"code": "motorbike", "price": 150000}]}',130,572,40,'start');
arrow([[330,610],[300,645],[320,685]]); text('contact',345,655,40,'start');
arrow([[1050,610],[1100,645],[1090,685]]); text('extras',1065,655,40,'end');
highlight(975,716,370,58);
rect(60,700,650,360); line(60,785,710,785,{strokeWidth:2.4});
text('raw.bookings',385,760,44);
[['id','5'],['contact__country','FR'],['contact__language','fr']].forEach(([k,v],i)=>{text(k,100,845+i*65,40,'start');text(v,610,845+i*65,40);});
rect(790,700,650,360); line(790,785,1440,785,{strokeWidth:2.4});
text('raw.bookings__extras',1112,760,44);
[['code','motorbike'],['price','150000']].forEach(([k,v],i)=>{text(k,840,845+i*65,40,'start');text(v,1300,845+i*65,40);});
// the same small mark on both cards
const mark=(x,y)=>{ell(x,y,34,34,{strokeWidth:2.6});line(x+17,y,x+62,y,{strokeWidth:2.6});line(x+48,y,x+48,y+18,{strokeWidth:2.6});line(x+62,y,x+62,y+18,{strokeWidth:2.6});};
mark(380,1025); mark(1085,1025);
curve([[410,1068],[560,1105],[750,1115],[940,1105],[1105,1068]],{stroke:BLUE,strokeWidth:3.6});
text('_dlt_id  =  _dlt_parent_id',750,1170,40);
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('a list inside a row becomes its own table.',430,1320,{to:[240,head],size:44,maxW:520});
cBubble('i never wrote a CREATE TABLE.',1110,1320,{to:[1265,head],size:44,maxW:400});
cLabel('tuan',230+65*s,gy-380*s);
cLabel('an',1270-65*s,gy-380*s,{side:'left'});
signature();
