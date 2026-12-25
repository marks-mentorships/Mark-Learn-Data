// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-06-count-the-rows.png
// kit: tools/comic-kit.js
// Reader gets: the same 24 homes over 268 days take 24 rows with type 1, 40 rows with type 2, and 6,148 rows with a copy a day.
cCaption('the same 24 homes, the same 268 days.',140,{size:64});
// one dot is one row, on a 12px grid
const dots=(x,y,cols,n)=>{for(let i=0;i<n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('cx',x+(i%cols)*12);c.setAttribute('cy',y+Math.floor(i/cols)*12);c.setAttribute('r',4);c.setAttribute('fill',INK);svg.appendChild(c);}};
dots(130,265,6,24);text('24 rows',270,302,56,'start');text('type 1 and type 3: one row per home',560,300,42,'start',GREY);
dots(130,385,8,40);text('40 rows',270,428,56,'start');text('type 2: one row per version',560,426,42,'start',GREY);
highlight(112,508,330,76);text('6,148 rows',125,568,60,'start');text('a copy a day: one row per home and night',560,566,42,'start',GREY);
dots(120,625,106,6148);
text('one dot is one row',120,1385,42,'start');
text('the homes were added during october 2019, so it is less than 24 x 268.',120,1440,38,'start',GREY);
const gy=1890,s=0.45,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});person(1310,gy,{s,mood:'neutral',look:-1});
cBubble('did so much change?',505,1595,{to:[215,head+4],size:46,maxW:300});
cBubble('no. only 16 changes. the rest are repeats.',960,1735,{to:[1282,head+16],size:44,maxW:400});
cLabel('bao',235,1800);cLabel('an',1332,1800);
signature();
