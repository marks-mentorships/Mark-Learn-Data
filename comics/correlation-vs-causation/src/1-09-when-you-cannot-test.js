// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-09-when-you-cannot-test.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: when you cannot test, compare with a group that did not change (a comparison group), and say "we think", because the two groups can differ in other ways.
cCaption('one home got a new price, and more bookings.\nbecause of it?',150,{size:62,maxW:1480});
text('1 february 2020: from 600,000 to 700,000 VND a night,',110,345,46,'start');text('and from a private room to an entire home',110,410,46,'start');
const grid=(x,y,n,c,d,g)=>{for(let i=0;i<n;i++)ccDot(x+(i%c)*g,y+Math.floor(i/c)*g,d);};
[[470,370,'Train Street Flat','new price',8,14,'1.8 times',8,34,44,85],[875,570,'15 other homes','no change',47,88,'1.9 times',11,24,34,75]].forEach(([y,h,t,u,a,b,f,c,d,g,o],i)=>{
  if(i)highlight(700,y+h-88,250,72);
  rect(80,y,950,h,{strokeWidth:3.4});text(t,115,y+66,50,'start');text(u,1000,y+66,42,'end',GREY);
  text('60 days before',120,y+135,42,'start');text('60 days after',580,y+135,42,'start');line(545,y+100,545,y+h-105,{strokeWidth:2,stroke:GREY});
  grid(135,y+180,a,c,d,g);grid(595,y+180,b,c,d,g);
  text(String(a),220,y+h-34,62);text(String(b),620,y+h-34,62);arrow([[290,y+h-55],[420,y+h-60],[550,y+h-55]],{strokeWidth:4});text(f,825,y+h-36,54);});
const gy=1840,s=0.58,head=gy-790*s;
person(1250,gy,{s,look:-1,mood:'happy'});cLabel('an',1298,gy-110);
cBubble('the others grew about as much.\nwe think the change did not do it.',600,1640,{to:[1192,head+80],size:44,maxW:1000});
lines(['nobody can go','back to that day','and use the hat.'],1062,590,44,62);
lines(['one dot is','one booking'],1062,880,44,62);
lines(['a comparison','group: homes','with no change'],1062,1070,44,62);
text('one home proves little, and its room type changed too.',110,1850,42,'start',GREY);
signature();
