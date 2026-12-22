// size: 1500x2000
// out: comics/terminal/images/3-09-export.png
// kit: tools/comic-kit.js
// Reader gets: a plain variable stays inside your shell, and export shares it with the programs you start.
cCaption('a variable is a named box. export lets other programs see inside.',130,{size:60,maxW:1200});
const boxes=(y,full,col)=>{rect(850,y,270,190,{strokeWidth:3});text('your shell',985,y+55,38,'middle',GREY);text('CITY = Hanoi',985,y+130,38);
  rect(1180,y,270,190,{strokeWidth:3});text('a program',1315,y+55,38,'middle',GREY);if(full){text('CITY = Hanoi',1315,y+130,38);arrow([[1122,y+95],[1148,y+92],[1176,y+95]],{stroke:BLUE,strokeWidth:4});}};
text('before',50,290,44,'start');
const a=frame(40,310,770,270,'terminal','');
lines(['$ CITY=Hanoi',"$ sh -c 'echo \"child sees: $CITY\"'",'child sees:'],70,a+60,38,62,'start');
boxes(350,false);
text('after',50,645,44,'start');
const b=frame(40,665,770,270,'terminal','');
highlight(101,b+20,120,52);
lines(['$ export CITY',"$ sh -c 'echo \"child sees: $CITY\"'",'child sees: Hanoi'],70,b+60,38,62,'start');
boxes(705,true);
text('the line an saves in ~/.zshrc:',750,985,40,'middle',GREY);
rect(520,1005,460,80,{strokeWidth:2.6});text('export CITY=Hanoi',750,1060,42);
text('tools read settings and API keys this way.',750,1130,38,'middle',GREY);
text('never share a file with a real key in it.',750,1175,38,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(220,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1280,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('right. it is your box until you share it.',640,1570,{to:[270,1590],size:44,maxW:400});
cBubble('so without export, the script sees nothing?',1120,1320,{to:[1270,head],size:44,maxW:540});
cLabel('tuan',220+60*s,gy-380*s);
cLabel('an',1280-60*s,gy-380*s,{side:'left'});
signature();
