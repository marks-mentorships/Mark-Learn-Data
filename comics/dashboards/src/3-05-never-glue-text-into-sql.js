// size: 1500x2000
// out: comics/dashboards/images/3-05-never-glue-text-into-sql.png
// kit: tools/comic-kit.js
// Reader gets: never build SQL by gluing user text into it; one quote breaks it, and an attacker can change it.
cCaption('an tries the short way: paste the city into the text. one name breaks it.',150,{size:62,maxW:1250});
const cross=(x,y)=>{line(x-28,y-28,x+28,y+28,{strokeWidth:5});line(x+28,y-28,x-28,y+28,{strokeWidth:5});};
cross(90,380);
text('f"... WHERE city = \'{city}\'"',170,395,46,'start');
text("city:  Vung Tau's Coast",170,485,46,'start');
text('DuckDB receives:',170,580,40,'start',GREY);
text("WHERE city = 'Vung Tau",170,660,48,'start');
text("'",733,660,48);
const tail=text("s Coast'",778,680,48,'start');tail.setAttribute('transform','rotate(11 778 680)');
curve([[770,700],[850,712],[900,745],[990,740]],{strokeWidth:2,roughness:3});
ell(733,642,38,62,{stroke:BLUE,strokeWidth:4});
highlight(160,762,310,62);
text('Parser Error: unterminated string literal',170,808,46,'start');
line(60,880,1440,880,{stroke:GREY,strokeWidth:2});
line(62,1010,82,1035,{strokeWidth:5});line(82,1035,122,975,{strokeWidth:5});
text('WHERE city = ?',170,1025,48,'start');
rect(720,930,620,200);line(720,930,1030,1020);line(1030,1020,1340,930);
text("Vung Tau's Coast",1030,1090,46);
text('always data, never SQL',1030,1170,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,look:1});
person(1330,gy,{s,mood:'unsure',look:-1});
cBubble('one little quote did that?',1090,1325,{to:[1330,head],size:46,maxW:400});
cBubble('and someone unfriendly could do much worse.',600,1660,{to:[185,head],size:44,maxW:520});
cLabel('tuan',240,1840);cLabel('an',1270,1840,{side:'left'});
signature();
