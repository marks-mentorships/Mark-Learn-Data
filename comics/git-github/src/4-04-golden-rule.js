// size: 1500x2000
// out: comics/git-github/images/4-04-golden-rule.png
// kit: tools/comic-kit.js
// Reader gets: never rewrite commits that others already pulled; on your own pushed branch, use git push --force-with-lease.
// commit circle with hash under it and optional message lines; labelled box
const g4c=(x,y,h,msg,o={})=>{const c=o.grey?GREY:INK;ell(x,y,54,54,{stroke:c,strokeWidth:o.grey?2:3.2,fill:'#fff',fillStyle:'solid'});
  if(h)text(h,x,y+66,38,'middle',c);if(msg)msg.forEach((m,i)=>text(m,x,y+112+i*44,38,'middle',c));};
const g4b=(s,x,y,sz=38)=>{const w=s.length*sz*0.52+36;rect(x-w/2,y-sz,w,sz*1.5,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});text(s,x,y,sz);};
cCaption('an rebased a branch she had already pushed. now her copy and github disagree.',140,{size:60});
const lift=(from,dy)=>[...svg.children].slice(from).forEach(e=>e.setAttribute('transform',`translate(0 ${dy})`));
const n0=svg.children.length;
[[390,'github','c0eada8'],[1110,'laptop','ea3c2b2']].forEach(([x,n,h])=>{rect(x-290,320,580,230);text(n,x,380,48);g4c(x-200,440,null);text(h,x-130,455,44,'start');text('Add host payouts report',x,520,40);});
line(715,420,785,420,{strokeWidth:4});line(715,455,785,455,{strokeWidth:4});line(775,395,725,480,{strokeWidth:4});
lift(n0,-35);const n1=svg.children.length;
text('may i rewrite it?',90,610,52,'start');
highlight(80,910,1340,130);
rect(80,650,1340,390);[780,910].forEach(y=>line(80,y,1420,y,{strokeWidth:2}));line(720,650,720,1040,{strokeWidth:2});
text('only on my laptop',110,730,44,'start');text('yes',750,730,44,'start');
text('pushed, but only i',110,835,44,'start');text('use the branch',110,885,44,'start');
text('yes, then',750,835,44,'start');text('git push --force-with-lease',750,885,44,'start');
text('main, or a branch',110,965,44,'start');text('others use',110,1015,44,'start');
text('no. use git revert',750,990,44,'start');
lift(n1,-22);
const gy=1800,s=0.46,head=gy-790*s;
person(250,gy,{s,mood:'unsure',look:1});person(1200,gy,{s,mood:'happy',look:-1});
cBubble('nobody else uses add-payouts. so i may.',400,1210,{to:[255,head-6],size:42,maxW:560});
cBubble('with lease. it stops if somebody pushed in between.',1085,1210,{to:[1195,head-6],size:42,maxW:560});
cLabel('an',190,1700,{side:'left'});cLabel('tuan',1260,1700);
text('--force-with-lease refuses if somebody else pushed since your last fetch.',W/2,1870,38,'middle',GREY);
text('plain --force does not check.',W/2,1918,38,'middle',GREY);
signature();
