// size: 1500x2000
// out: comics/snowflake/images/3-03-row-access.png
// kit: tools/comic-kit.js
// Reader gets: a row access policy decides which rows a role gets back, using a small table that says who may see what.
const tb=(x,y,cw,rh,rows,fs=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x;cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.7,fs,'middle',i?INK:GREY);c+=cw[j];});});};
cCaption('bao should see finished orders only. this time an hides rows, not a column.',150,{size:62});
// tall table
rect(75,320,430,360,{strokeWidth:3});line(75,390,505,390,{strokeWidth:2.4});
for(const y of [440,488,590,638])line(120,y,460,y,{stroke:GREY,strokeWidth:2});
text('WORK.ORDERS_GOV',290,368,38);text('99 rows inside',290,550,44);
arrow([[290,685],[290,725],[290,768]]);
// gate
rect(70,780,460,100,{strokeWidth:3.2});text('ORDERS_BY_STATUS',300,843,38);
line(130,880,130,930);line(450,880,450,930);
text('WORK.STATUS_ACCESS',1030,740,42);
highlight(640,835,780,62);
tb(640,770,[430,350],65,[['ROLE_NAME','STATUS'],['LEARN_READER','completed']],40);
line(530,830,640,850,{strokeWidth:2.4});
arrow([[180,885],[170,940],[170,1000]]);
arrow([[400,885],[560,950],[700,1000]],{stroke:BLUE});
text('ACCOUNTADMIN gets 99',80,1060,42,'start');
text('LEARN_READER gets 67',620,1060,42,'start');
const gy=1880,s=0.5,head=gy-790*s;

person(330,gy,{s,mood:'unsure',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cLabel('bao',280,1690,{side:'left'});cLabel('an',1200,1690);
cBubble('and if i need shipped orders too?',400,1255,{to:[330,head],size:44,maxW:420});
cBubble('i add one row here. the policy doesn\u2019t change.',1070,1255,{to:[1145,head],size:44,maxW:440});
signature();
