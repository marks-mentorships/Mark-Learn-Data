// size: 1500x2000
// out: comics/timestamps/images/1-03-epoch.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: epoch time, or Unix time, counts the seconds since 1 january 1970, 00:00 UTC. booking 44 is 1578108600, one number for everybody.
cCaption('a computer needs no clock on a wall.\nit counts seconds.',140,{size:64});
// fifty years, a tick every ten. tuan stands on the line
const L=150,R=1300,y0=1150;line(L,y0,1430,y0,{strokeWidth:4});
for(let i=0;i<=5;i++){const x=L+(R-L)*i/5;line(x,y0-18,x,y0+18,{strokeWidth:3.4});text(String(1970+i*10),x,y0+80,48);}
text('0',L,y0-45,84);
person(320,y0-14,{s:0.8,look:1,mood:'happy'});cLabel('tuan',385,810,{size:46});
cBubble('no zone. no day.\none number for everybody.',850,520,{to:[395,640],size:54,maxW:760});
arrow([[440,1090],[760,1010],[1040,1005],[1235,1060]],{strokeWidth:3});text('one more every second',800,950,48);
tsPin(R,y0,1.5);text('booking 44',R,880,48);
arrow([[R,1260],[R,1330],[R,1410]],{strokeWidth:3});
highlight(120,1442,1250,200);
[...'1578108600'].forEach((d,i)=>{const x=110+i*128;rect(x,1430,118,225,{strokeWidth:3.6});text(d,x+59,1592,130);});
text('epoch time: seconds since 1 january 1970, 00:00 UTC',W/2,1755,50);
signature();
