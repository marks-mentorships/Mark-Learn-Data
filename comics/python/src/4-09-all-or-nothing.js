// size: 1500x2000
// out: comics/python/images/4-09-all-or-nothing.png
// kit: tools/comic-kit.js
// Reader gets: a transaction makes a group of steps all happen or none, so a failed load leaves the old rows in place.
const pyc=(arr,x,y,sz,lh)=>arr.forEach((l,i)=>{const n=l.length-l.trimStart().length;text(l.slice(n),x+n/4*sz*1.9,y+i*lh,sz,'start');});

cCaption('the load deletes the old rows, then puts in new ones. what if it breaks in between?',125,{size:60,maxW:1400});
frame(50,235,1400,565,'editor');
pyc(['try:','    con.begin()','    con.execute("DELETE FROM bookings")','    con.executemany(','        "INSERT INTO bookings VALUES (?, ?)", new_rows','    )','    con.commit()','except duckdb.Error as error:','    con.rollback()','    print("load failed:", type(error).__name__)'],90,350,38,47);
rect(820,585,590,70,{strokeWidth:2.4});text('load failed: ConversionException',1115,632,36+2,'middle');
rect(840,815,440,65,{strokeWidth:2.4});text('B0005 not a number',1060,860,38);
arrow([[828,848],[770,865],[750,892]]);arrow([[750,892],[790,872],[830,868]]);
highlight(1125,968,310,96);
const tub=(x,o)=>cyl(x,895,340,195,o);
tub(50);tub(580,{stroke:GREY,strokeLineDash:[12,12]});tub(1110);
text('before',220,1135,40);text('after DELETE',750,1135,40,'middle',GREY);text('after rollback',1280,1135,40);
[220,1280].forEach(x=>{text('B0002 17700000',x,1005,38);text('B0005 1230000',x,1048,38);});
arrow([[400,993],[480,993],[570,993]]);
arrow([[930,1005],[1015,1005],[1100,1005]],{stroke:BLUE,strokeWidth:3.6});text('rollback',1015,975,38);
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'unsure',look:1});person(1350,gy,{s,mood:'happy',look:-1});
cLabel('an',200,1760);cLabel('tuan',1300,1830,{side:'left'});
cBubble('the insert failed. are the old rows gone?',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('no. all of it happens, or none of it.',940,1640,{to:[1310,head-5],size:44,maxW:400});
signature();
