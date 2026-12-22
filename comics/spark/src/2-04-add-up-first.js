// size: 1500x2000
// out: comics/spark/images/2-04-add-up-first.png
// kit: tools/comic-kit.js
// Reader gets: `reduceByKey` adds up inside each partition before the shuffle, so fewer records travel than with `groupByKey`.
const pBox=(x,y,w,h,title,rows,size=42)=>{rect(x,y,w,h,{strokeWidth:3});if(title)text(title,x+w/2,y+48,38,'middle',GREY);
  const y0=title?y+108:y+(h-(rows.length-1)*size*1.35)/2+size*0.32;rows.forEach((r,i)=>text(r,x+w/2,y0+i*size*1.35,size));};
const P=[['Hanoi, 40','Hanoi, 20'],['Da Nang, 30','Da Nang, 50'],['Hanoi, 60','Hoi An, 10']];

cCaption('count the views by city. how many records have to travel?',150,{size:62});
const col=(x,title,sent)=>{text(title,x+330,370,title.length>20?38:48);
  P.forEach((rows,i)=>{const y=420+i*170;pBox(x,y,250,140,'',rows,38);
    arrow([[x+262,y+70],[x+285,y+70],[x+306,y+70]],{strokeWidth:2.6});pBox(x+318,y,342,140,'',sent[i].split(', '),38);});};
col(50,'groupByKey()',['Hanoi 1, Hanoi 1','Da Nang 1, Da Nang 1','Hanoi 1, Hoi An 1']);
col(790,'reduceByKey(lambda a, b: a + b)',['Hanoi 2','Da Nang 2','Hanoi 1, Hoi An 1']);
line(750,340,750,1010,{strokeWidth:2,stroke:GREY});
text('6 records move',380,1000,52);
highlight(912,955,418,62); text('4 records move',1120,1000,52);
arrow([[380,1035],[420,1085],[500,1125]]); arrow([[1120,1035],[1080,1085],[1000,1125]]);
rect(350,1140,800,110,{strokeWidth:3}); text('Hanoi 3, Da Nang 2, Hoi An 1',750,1210,46);
const gy=1900,s=0.58,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('same answer, less traffic. on 480 million rows, that matters.',920,1475,{to:[420,head+40],size:46,maxW:520});
cLabel('an',280,gy-200,{side:'left'});
signature();
