// size: 1500x2000
// out: comics/snowflake/images/2-04-qualify.png
// kit: tools/comic-kit.js
// Reader gets: QUALIFY filters on a window function, so one short query keeps only the newest event of each order.
const tb=(x,y,cw,rh,rows,sz=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.7,sz,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('linh asks: where is each order now? an keeps only its latest event.',150,{size:60,maxW:1300});
highlight(168,909,200,62);
tb(120,300,[260,300,360,340],80,[['ORDER_ID','EVENT','AT','row number'],['','','',''],['','','',''],['','','',''],['','','',''],['','','','']],42);
[['1','completed','2018-12-01','1'],['1','shipped','2018-11-28','2'],['1','placed','2018-11-24','3'],['7','shipped','2018-04-22','1'],['7','placed','2018-04-19','2']].forEach((r,i)=>{
  const y=300+(i+1)*80+55,out=r[3]!=='1';[250,530,860,1210].forEach((x,j)=>text(r[j],x,y,42,'middle',out?'#999':INK));
  if(out)line(160,y-14,1340,y-14,{stroke:GREY,strokeWidth:2.6,roughness:1});});
rect(100,860,1300,210,{strokeWidth:2.6});
lines(['QUALIFY ROW_NUMBER() OVER (','  PARTITION BY ORDER_ID ORDER BY AT DESC) = 1'],180,953,44,76);
const gy=1920,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'neutral',look:1}); person(1130,gy,{s,mood:'happy',look:-1,pose:'wave'});
cLabel('linh',225,gy-200,{side:'left'}); cLabel('an',1175,gy-180);
cBubble('and in total?',350,1250,{to:[280,head],size:48,maxW:400});
cBubble('40 orders: 17 completed, 12 shipped, 11 returned.',1030,1240,{to:[1125,head],size:46,maxW:640});
signature();
