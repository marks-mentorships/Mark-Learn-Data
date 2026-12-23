// size: 1500x2000
// out: comics/capstone/images/2-10-the-join-that-made-money.png
// kit: tools/comic-kit.js
// Reader gets: when one row matches three, its money is counted three times and no error appears, so count the rows before and after a join.
cCaption('an tries the join with the city sheet as it was, with three hanoi rows',140,{size:60});
rect(40,450,330,220); text('booking 44',205,515,44); text('Hanoi',205,575,44); text('244.26',205,635,44);
const Y=[400,560,720];
['Hanoi','Hanoi (was Hanio)','Hanoi'].forEach((n,i)=>{const y=Y[i];
  rect(500,y-50,420,100); text(n,710,y+13,40);
  line(374,560,496,y,{strokeWidth:3});
  arrow([[924,y],[975,y-3],[1030,y]],{strokeWidth:2.6});
  text('244.26',1190,y+15,46,'end');});
line(1040,775,1200,773,{strokeWidth:3});
text('732.78',1190,855,54,'end');
ell(1104,836,240,110,{stroke:BLUE,strokeWidth:3.6});
text('sum',960,852,40,'end',GREY);
highlight(765,1108,210,66);
text('paid amounts',1220,985,40,'middle',GREY);
line(150,1010,1360,1010,{strokeWidth:2.4});
text('before the join',170,1070,44,'start'); text('105 rows',870,1070,44); text('18,756.02',1330,1070,44,'end');
text('after the join',170,1155,44,'start'); text('181 rows',870,1155,44); text('32,249.02',1330,1155,44,'end');
text('first week loaded',W/2,1240,40,'middle',GREY);
const gy=1825,s=0.55,head=gy-790*s;
person(170,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1330,gy,{s,pose:'rest',mood:'unsure',look:-1});
text('tuan',170,gy+65,48); text('an',1330,gy+65,48);
cBubble('it ran. it looks normal. it is wrong.',930,1410,{to:[1320,head-5],size:46,maxW:540});
cBubble('count the rows, join, count again.',600,1670,{to:[200,head-5],size:46,maxW:520});
signature();
