// size: 1500x2000
// out: comics/python/images/3-03-filter.png
// kit: tools/comic-kit.js
// Reader gets: a condition gives True or False for every row, and putting it in brackets keeps the True rows.
const cd3=(arr,x,y,sz=38,lh=50)=>arr.forEach((s,i)=>{const b=s.trimStart();text(b,x+(s.length-b.length)*sz*0.55,y+i*lh,sz,'start');});
cCaption('a question about a column gives a yes or a no for every row.',150,{size:62,maxW:1200});
highlight(640,488,150,50);
const rows=[['0','B0001','3'],['1','B0002','10'],['2','B0003','3'],['3','B0004','2'],['4','B0005','1'],['5','B0006','10']];
const ry=i=>462+i*60;
const hd=(x)=>{text('booking_id',x+170,390,38);text('nights',x+365,390,38);line(x,408,x+430,408,{strokeWidth:2.6});};
const row=(x,r,y)=>{text(r[0],x+25,y,38,'middle',GREY);text(r[1],x+170,y,38);text(r[2],x+365,y,38);};
hd(50);rows.forEach((r,i)=>row(50,r,ry(i)));
text('nights >= 10',715,390,38);line(605,408,825,408,{strokeWidth:2.6});
['False','True','False','False','False','True'].forEach((v,i)=>text(v,715,ry(i),38));
hd(1010);row(1010,rows[1],ry(0));row(1010,rows[5],ry(1));
arrow([[790,515],[900,480],[1010,458]],{stroke:BLUE,strokeWidth:3.4});
frame(60,830,840,410,'editor');
cd3(['big = bookings[','    (bookings["status"] == "confirmed")','    & (bookings["nights"] >= 10)',']','print(len(big))'],90,950,40,58);
text('WHERE',960,960,44,'start',GREY);line(945,948,400,948,{stroke:GREY,strokeWidth:2});
lines(['&: and. each condition','needs its own','parentheses'],960,1050,40,50,'start',GREY);line(945,1052,720,1062,{stroke:GREY,strokeWidth:2});
frame(960,1260,300,170,'terminal');text('12',990,1395,44,'start');
const gy=1900,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
cBubble('yes stays, no goes. it is WHERE again.',720,1580,{to:[275,head+10],size:48,maxW:460});
cLabel('an',230-75*s,gy-300*s,{side:'left'});
signature();
