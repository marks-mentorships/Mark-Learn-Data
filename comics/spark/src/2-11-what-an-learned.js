// size: 1500x2000
// out: comics/spark/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
rect(90,340,1320,900);
['1  narrow steps stay in their piece','2  wide steps shuffle rows, and that costs','3  add up before you move',
 '4  a lost piece is rebuilt from its recipe','5  look for Exchange in the plan'].forEach((l,i)=>{const y=480+i*165;
  if(i==4)highlight(214,1096,710,60);text(l,150,y,50,'start');
  curve([[1300,y-20],[1318,y],[1355,y-50]],{strokeWidth:5});});
const gy=1880,s=0.6,head=gy-790*s;
person(380,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('it works on six rows. now for the real log.',920,1480,{to:[470,head+30],size:48,maxW:480});
cLabel('an',330,gy-220,{side:'left'});
signature();
