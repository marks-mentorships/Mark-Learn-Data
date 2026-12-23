// size: 1500x2000
// out: comics/python/images/1-05-numbers.png
// kit: tools/comic-kit.js
// Reader gets: a variable is a name for a value, whole numbers and decimals are different types, and money is kept in whole numbers.
cCaption('a name on the left, a value on the right. now python can do the sums.',150,{size:64,maxW:1150});
rect(100,300,1300,780,{strokeWidth:3});line(680,300,680,1080,{strokeWidth:2.4});line(100,380,1400,380,{strokeWidth:2.4});
text('the code',390,357,40,'middle',GREY);text('what it prints',1040,357,40,'middle',GREY);
['price = 1_650_000','nights = 3','print(price * nights)','print(17 // 7, 17 % 7)','print(6 / 2)','print(0.1 + 0.2)'].forEach((t,i)=>text(t,150,452+i*110,46,'start'));
highlight(718,966,545,46);
[['4950000','int: a whole number'],['2 3','17 nights = 2 weeks and 3 nights'],['3.0','/ always gives a decimal: a float'],['0.30000000000000004','floats are close, not exact']].forEach(([o,n],i)=>{
  const y=672+i*110;text(o,730,y,46,'start');text(n,730,y+44,38,'start',GREY);});
const gy=1890,s=0.47,head=gy-790*s;
person(340,gy,{s,mood:'happy',look:1});person(1130,gy,{s,look:-1});
text('an',340,gy+75,48);text('tuan',1130,gy+75,48);
cBubble('why is that not 0.3?',370,1295,{to:[345,head],size:46,maxW:400});
cBubble('decimals are stored almost right. keep money in whole numbers.',1070,1295,{to:[1125,head],size:44,maxW:530});
signature();
