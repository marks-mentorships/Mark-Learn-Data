// size: 1500x2000
// out: comics/python/images/1-08-lists-and-dicts.png
// kit: tools/comic-kit.js
// Reader gets: a table in Python is a list of dictionaries: one dictionary per row, with the column names as keys.
const pyl=(a,x,y,sz,lh,c=INK)=>a.forEach((s,i)=>{const n=s.match(/^ */)[0].length;text(s.slice(n),x+n*18,y+i*lh,sz,'start',c);});

cCaption('one booking is a dictionary. many bookings are a list of them.',150,{size:64,maxW:1150});
highlight(701,441,58,46);
[['booking_id','city','nights'],['B0001','Hoi An','3'],['B0002','Sa Pa','10'],['B0005','Hanoi','1']].forEach((r,i)=>r.forEach((c,j)=>text(c,[140,440,710][j],340+i*62+(i?12:0),44,'start')));
line(125,362,880,362,{strokeWidth:2.6});
frame(1000,290,400,250,'terminal');
lines(['10','none'],1050,430,46,64);
frame(100,610,1300,485,'editor');
pyl(['bookings = [','    {"booking_id": "B0001", "city": "Hoi An", "nights": 3},','    {"booking_id": "B0002", "city": "Sa Pa", "nights": 10},','    {"booking_id": "B0005", "city": "Hanoi", "nights": 1},',']','print(bookings[1]["nights"])','print(bookings[1].get("note", "none"))'],145,735,40,54);
arrow([[765,462],[945,500],[1000,610],[1180,700],[1185,800],[1105,835]],{stroke:BLUE,strokeWidth:3.4});
lines(['[1]  the second row: counting starts at 0','["nights"]  the column','.get  a default when the key is missing'],140,1140,38,42,'start',GREY);
const gy=1890,s=0.47,head=gy-790*s;
person(340,gy,{s,pose:'think',look:1});person(1130,gy,{s,mood:'happy',look:-1});
text('an',340,gy+75,48);text('tuan',1130,gy+75,48);
cBubble('so row first, then column.',370,1360,{to:[345,head],size:44,maxW:400});
cBubble('yes. files and APIs give you this shape too.',1070,1360,{to:[1125,head],size:44,maxW:580});
signature();
