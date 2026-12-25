// size: 1500x2000
// out: comics/extract-vs-live/images/1-07-monday-at-nine.png
// kit: tools/comic-kit.js
// Reader gets: when everybody opens the live page at the same time, queries wait in a queue (concurrency), and the warehouse runs, and usually costs money, all morning.
cCaption('what if all 50 come at once,\non a monday at 9:00?',140,{size:64});
const slip=(x,y)=>{rect(x,y,96,58,{strokeWidth:2.6});text('SQL',x+48,y+43,38);};
// the queue
highlight(60,318,250,76);text('40 wait',80,375,60,'start');
for(let r=0;r<5;r++)for(let c=0;c<8;c++)slip(60+c*106,430+r*80);
arrow([[915,620],[945,618],[985,620]],{strokeWidth:5});
// the warehouse
cyl(1000,320,440,590,{strokeWidth:3.6});text('the warehouse',1220,386,46);text('10 run',1220,500,60);
for(let r=0;r<5;r++)for(let c=0;c<2;c++)slip(1117+c*110,525+r*68);
text('a made-up monday. say 10 run at a time.',60,900,42,'start',GREY);
// when is the warehouse awake
const at=h=>330+(h-6)*175;
text('when does the warehouse run?',60,1025,50,'start');
[['extract',1080,[[6,6.25]]],['live',1190,[[9,12]]]].forEach(([n,y,runs])=>{text(n,60,y+50,50,'start');line(at(6),y+70,at(12),y+70,{strokeWidth:2.4,stroke:GREY});
  runs.forEach(([a,b])=>rect(at(a),y,(b-a)*175,70,{fill:INK,fillStyle:'hachure',fillWeight:2,hachureGap:12,strokeWidth:3.2}));});
[6,9,12].forEach(h=>{line(at(h),1275,at(h),1295,{strokeWidth:3});text(h+':00',at(h),1345,44);});
text('people click all morning. while it runs, you usually pay.',60,1425,48,'start');
const gy=1890,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});cLabel('bao, sales',275,gy-85);
cBubble('i clicked once. why is my page still empty?',890,1665,{to:[275,head+45],size:50,maxW:660});
signature();
