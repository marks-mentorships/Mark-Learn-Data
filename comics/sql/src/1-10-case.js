// size: 1500x2000
// out: comics/sql/images/1-10-case.png
// kit: tools/comic-kit.js
// Reader gets: CASE turns a value into a label, the first test that is true wins, and a missing value needs its own test at the top.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('CASE gives each row a label. the tests run from top to bottom, and the first match wins.',130,{size:60,maxW:1250});
frame(30,350,750,340,'editor','label.sql');
lines(["CASE WHEN rating IS NULL THEN 'none'","     WHEN rating >= 4 THEN 'high'","     ELSE 'low'","END AS label"],45,485,38,56);
[['rating IS NULL','NULL','none'],['rating >= 4','4','high'],['ELSE','2','low']].forEach(([c,v,w],i)=>{const x=810+i*90,y=450+i*200;
  line(x,y,x+290,y,{strokeWidth:4}); if(i<2)line(x+90,y,x+90,y+200,{strokeWidth:4});
  text(c,x+14,y-20,38,'start');
  arrow([[x+292,y],[x+310,y-1],[x+325,y]],{strokeWidth:3});
  ell(x+395,y,130,120,{strokeWidth:3});text(v,x+395,y+13,38,'middle',v=='NULL'?GREY:INK);
  text(w,x+395,y+108,42);});
highlight(955,1034,110,48);
tbl(270,980,[110,170,400,280],52,[['id','rating','with the first step','without it'],['1','NULL','none','low'],['3','2','low','low'],['4','4','high','high']],'rrll');
const gy=1890,s=0.52,head=gy-790*s;
person(140,gy,{s,mood:'neutral',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cLabel('tuan',178,gy-220*s);
cLabel('an',1322,gy-220*s,{side:'left'});
cBubble('no rating is not a bad rating.',470,1365,{to:[170,head],size:46,maxW:380});
cBubble('so i ask about NULL first.',1030,1365,{to:[1330,head],size:46,maxW:380});
signature();
