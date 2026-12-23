// size: 1500x2000
// out: comics/sql/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about SQL: a person asks a table a question and gets rows back.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
text('SQL,',750,230,150);text('drawn',750,390,150);
text('a comic in four chapters',750,480,50,'middle',GREY);
const ty=frame(250,550,1000,270,'editor','question.sql');
highlight(610,1124,740,68);
lines(['SELECT name, region','FROM cities;'],320,ty+85,60,90,'start');
arrow([[1180,845],[1260,930],[1160,1010]],{stroke:BLUE,strokeWidth:4});
tbl(600,1040,[500,260],80,[['name','region'],['Hanoi','North'],['Ho Chi Minh City','South'],['Da Nang','Central']],'ll',48);
text('...',980,1420,60,'middle',GREY);
const gy=1830,s=0.66;
person(240,gy,{s,pose:'point',look:1,mood:'happy',to:[430,1290]});
cLabel('an',280,gy-300*s);
signature();
