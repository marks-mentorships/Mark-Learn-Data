// size: 1500x2000
// out: comics/snowflake/images/1-05-credits.png
// kit: tools/comic-kit.js
// Reader gets: each warehouse size doubles the credits per hour, and every start is billed for at least 60 seconds.
cCaption('linh asks the first question: what does it cost?',150,{size:64,maxW:1200});
rect(120,285,1260,630,{strokeWidth:3});text('credits per hour',160,350,44,'start',GREY);
line(220,830,1280,830);
[['X-Small',1],['Small',2],['Medium',4],['Large',8]].forEach(([n,v],i)=>{const x=290+i*260,h=v*52;
  rect(x,830-h,140,h,{fill:INK,fillStyle:'hachure',hachureGap:14,strokeWidth:2.6});text(String(v),x+70,812-h,46);text(n,x+70,885,42);});
highlight(605,1008,420,66);
rect(150,970,1200,145);rect(150,970,220,145,{fill:INK,fillStyle:'hachure',hachureGap:22,fillWeight:0.8,strokeWidth:2.6});
rect(166,988,188,108,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
text('query:',260,1033,38);text('10 seconds',260,1080,38);
text('billed: 60 seconds',815,1058,48);
const gy=1890,s=0.53,head=gy-790*s;
person(270,gy,{s,pose:'think',mood:'unsure',look:1});person(1230,gy,{s,mood:'happy',look:-1});
cLabel('linh',225,gy-220,{side:'left'});cLabel('an',1275,gy-220);
cBubble('so we buy the biggest one?',320,1255,{to:[280,head],size:46,maxW:380});
cBubble('no. start at X-Small. bigger only helps big queries.',1030,1255,{to:[1225,head],size:44,maxW:650});
signature();
