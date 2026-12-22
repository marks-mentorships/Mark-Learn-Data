// size: 1500x2000
// out: comics/terminal/images/2-05-four-ways-to-read.png
// kit: tools/comic-kit.js
// Reader gets: cat prints a whole file, less scrolls a long one, head shows the start and tail shows the end.
cCaption('four commands read a file.\npick by its size.',120,{size:60});
const sheet=(x,y,a,b,n,d)=>{rect(x,y,210,320);
  for(let i=0;i<14;i++){const on=i>=a&&i<=b;line(x+25,y+30+i*20,x+180-(i%3)*22,y+30+i*20,{strokeWidth:on?5:2,stroke:on?INK:'#bbb',roughness:0.8});}
  text(n,x+240,y+80,60,'start');lines(cWrap(d,400,40),x+240,y+160,40,52,'start',GREY);};
sheet(80,250,0,13,'cat','all of it, short files');
sheet(780,250,3,9,'less','one screen at a time, press q to leave');
rect(795,250+75,180,160,{strokeWidth:2.2});
sheet(80,620,0,9,'head','the first 10 lines');
sheet(780,620,4,13,'tail','the last 10 lines');
const y=frame(420,1010,1010,480,'terminal','reports/2020');
highlight(450,y+197,455,52);
lines(['$ head -n 3 bookings.csv','id,user_id,listing_id,city,created_at','43,12,8,Saigon,2020-01-04','44,5,2,Hanoi,2020-01-04','$ tail -n 1 bookings.csv','52,30,2,Hanoi,2020-01-05'],460,y+57,40,60);
const gy=1900,s=0.62,head=gy-790*s;
person(200,gy,{s,pose:'point',to:[330,1330],mood:'happy',look:1});
cBubble('row 44! user 5 booked listing 2. i know that one.',880,1700,{to:[305,head+90],size:48,maxW:560});
cLabel('an',245,1740);
signature();
