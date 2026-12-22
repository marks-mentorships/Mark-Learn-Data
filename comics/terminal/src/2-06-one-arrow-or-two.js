// size: 1500x2000
// out: comics/terminal/images/2-06-one-arrow-or-two.png
// kit: tools/comic-kit.js
// Reader gets: > writes output into a file and erases what was there, >> adds to the end.
cCaption('an arrow sends the answer into a file. one arrow replaces, two arrows add.',120,{size:60,maxW:1200});
text('todo.md starts with one line:  rank the cities',W/2,340,42,'middle',GREY);
const paper=(y,ls)=>{rect(950,y,460,240);text('todo.md',1180,y+55,40,'middle',GREY);line(970,y+75,1390,y+75,{strokeWidth:1.8,stroke:GREY});
  lines(ls,990,y+135,44,64);};
highlight(552,447,54,58);
text('$ echo "check the log" >> todo.md',80,490,44,'start');
text('add to the end',80,580,44,'start',GREY);
arrow([[660,540],[780,585],[930,570]]);
paper(440,['rank the cities','check the log']);
curve([[1335,628],[1350,650],[1390,595]],{strokeWidth:5});
line(80,750,1420,750,{strokeWidth:1.8,stroke:GREY});
text('$ echo "check the log" > todo.md',80,850,44,'start');
text('erase, then write',80,940,44,'start',GREY);
arrow([[660,900],[780,945],[930,930]]);
paper(800,['check the log']);
line(1340,915,1385,960,{strokeWidth:5}); line(1385,915,1340,960,{strokeWidth:5});
const fall=text('rank the cities',1090,1135,44,'middle',GREY); fall.setAttribute('transform','rotate(8 1090 1120)');
[920,1000,1080].forEach(x=>line(x+60,1054,x+52,1078,{strokeWidth:2,stroke:GREY}));
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'unsure',look:1});
person(1240,gy,{s,look:-1});
cBubble('one arrow ate my first line.',370,1305,{to:[265,head-4],size:46,maxW:420});
cBubble('want to keep it? use two.',1110,1305,{to:[1235,head-4],size:46,maxW:400});
cLabel('an',305,1780); cLabel('tuan',1195,1780,{side:'left'});
signature();
