// size: 1500x2000
// out: comics/streaming/images/4-05-watermark.png
// kit: tools/comic-kit.js
// Reader gets: a watermark is the program's guess that it has seen everything up to a time, and it decides when a window is closed.
cCaption('when is a window finished? late events may still come. an needs a rule.',140,{size:62});
const g0=svg.childNodes.length;
highlight(115,345,1270,70);
text('watermark = newest event time - allowed lateness',W/2,395,48);
text('a small example',110,495,40,'start',GREY);
text('15-minute windows, 5 minutes allowed',1390,495,40,'end',GREY);
rect(100,520,1300,430,{strokeWidth:3});line(100,605,1400,605,{strokeWidth:2.6});
[350,930].forEach(x=>line(x,520,x,950,{strokeWidth:1.8,stroke:GREY}));
[['event','what happens','watermark after'],['09:01','counted in 09:00','08:56'],['09:16','counted in 09:15','09:11'],['09:14','counted in 09:00','09:11'],['09:20','counted in 09:15','09:15']]
 .forEach((r,i)=>r.forEach((v,j)=>text(v,[225,640,1165][j],i?590+i*84:576,i?46:40,'middle',i?INK:GREY)));
text('row 3: the watermark never goes back',110,1010,38,'start',GREY);
arrow([[1220,955],[1215,1000],[1170,1040]]);
rect(400,1050,1000,100,{strokeWidth:5});rect(412,1062,976,76,{strokeWidth:2});
text('window 09:00 closes: its end, 09:15, is reached',900,1115,42);
const gm=document.createElementNS(svg.namespaceURI,'g');gm.setAttribute('transform','translate(0 -50)');[...svg.childNodes].slice(g0).forEach(n=>gm.appendChild(n));svg.appendChild(gm);
const gy=1900,s=0.5,head=gy-790*s;
person(300,gy,{s,look:1});person(1150,gy,{s,pose:'think',mood:'unsure',look:-1});
cLabel('tuan',265,1700,{side:'left'});cLabel('an',1190,1700);
cBubble('09:14 came after 09:16, and it still counts?',1030,1265,{to:[1145,head],size:44,maxW:460});
cBubble('you allowed five minutes. so the window was open.',450,1285,{to:[305,head],size:44,maxW:480});
signature();
