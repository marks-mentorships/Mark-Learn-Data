// size: 1500x2000
// out: comics/python/images/2-08-csv-and-json.png
// kit: tools/comic-kit.js
// Reader gets: a CSV file holds only text, so numbers must be converted, while JSON keeps numbers and can nest one thing inside another.
const code=(src,x,y,size,lh)=>src.split('\n').forEach(l=>{if(!l){y+=lh/2;return;}const t=l.trimStart();
  text(t,x+(l.length-t.length)*size*0.5,y,size,'start');y+=lh;});

cCaption('two files, two shapes. one of them lies about numbers.',120,{size:60,maxW:1200});
text('bookings.csv',60,270,48,'start');
rect(50,290,520,170);lines(['booking_id,...,nights,...','B0001,...,3,...'],80,355,40,60);
frame(610,240,840,220,'editor');
code(`print(row["nights"] * 2)
print(int(row["nights"]) * 2)`,640,370,40,54);
highlight(630,488,76,54);
lines(['33','6'],645,528,42,56);
text("'3' is text",800,555,40,'start',GREY);
line(50,625,1450,625,{strokeWidth:2,stroke:GREY});
text('reviews.json',60,685,48,'start');
rect(50,705,800,600);
code(`{
  "review_id": 1,
  "booking_id": "B0518",
  "rating": 5,
  "guest": {
    "name": "Emma Clark",
    "country": "Australia"
  },
  "tags": ["slow wifi", "friendly host"]
}`,90,765,40,56);
rect(50,1330,1000,100);
text('print(review["guest"]["country"], review["rating"])',80,1395,38,'start');
text('Australia 5',80,1485,42,'start');
text('5 is a number',370,1485,38,'start',GREY);
arrow([[520,1345],[780,1260],[765,1125],[550,1092]],{stroke:BLUE,strokeWidth:3.6});
const gy=1895,s=0.42,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});person(1200,gy,{s,mood:'happy',look:-1});
cBubble('three nights times two is 33?',620,1630,{to:[222,head+25],size:44,maxW:420});
cBubble('emma liked us. she did not like the wifi.',1170,1180,{to:[1200,head-4],size:44,maxW:400});
cLabel('an',225,1820);cLabel('hoa',1165,1820,{side:'left'});
signature();
