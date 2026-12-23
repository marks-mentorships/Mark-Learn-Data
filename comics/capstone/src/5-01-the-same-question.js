// size: 1500x2000
// out: comics/capstone/images/5-01-the-same-question.png
// kit: tools/comic-kit.js
// Reader gets: the same question now has one answer, and an can show each step behind it.
cCaption('epilogue: linh asks the same question again',130,{size:56,maxW:1400});
const ty=frame(380,180,740,350,'browser','localhost:8501');
text('Homestay revenue',750,ty+70,52);
text('Data through 2020-03-31',750,ty+135,40,'middle',GREY);
highlight(570,ty+165,360,95);text('$1,200,000',750,ty+238,72);
// the road, drawn backwards: from the page to booking 44
const B={stroke:BLUE,strokeWidth:4};
curve([[1120,400],[1270,420],[1320,500],[1320,610]],B);
[['dashboard',1200,240],['mart',950,170],['star',720,170],['raw',500,160]].forEach(([n,x,w])=>{rect(x,610,w,100);text(n,x+w/2,675,42);});
line(1200,660,1120,660,B);line(950,660,890,660,B);line(720,660,660,660,B);line(500,660,440,660,B);
rect(20,600,420,120);text('booking 44: 244.26',230,675,40);
const gy=1800,s=0.5,head=gy-790*s;
const P=[['linh',190],['hoa',560],['bao',940],['an',1300]];
P.forEach(([n,x],i)=>{person(x,gy,{s,mood:'happy',look:i<2?1:-1});text(n,x,gy+80,48);});
cBubble('what was our revenue this quarter?',280,915,{to:[192,head],size:46,maxW:340});
cBubble('1.20M.',545,1180,{to:[558,head],size:48,maxW:250});
cBubble('1.20M. and 0.15M still to come, i hope.',775,910,{to:[938,head],size:44,maxW:360});
cBubble('pick any booking. i can show you the road.',1265,940,{to:[1300,head],size:44,maxW:340});
signature();
