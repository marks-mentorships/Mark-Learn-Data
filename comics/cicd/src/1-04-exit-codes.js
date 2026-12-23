// size: 1500x2000
// out: comics/cicd/images/1-04-exit-codes.png
// kit: tools/comic-kit.js
// Reader gets: every check ends with a number: 0 means passed, any other number means failed, and that number is all CI looks at.
const okMark=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.8,roughness:0.9});curve([[x-r*0.5,y],[x-r*0.12,y+r*0.42],[x+r*0.52,y-r*0.45]],{strokeWidth:4,roughness:0.5});};
const noMark=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.8,roughness:0.9});line(x-r*0.42,y-r*0.42,x+r*0.42,y+r*0.42,{strokeWidth:4,roughness:0.5});line(x+r*0.42,y-r*0.42,x-r*0.42,y+r*0.42,{strokeWidth:4,roughness:0.5});};
cCaption('every command ends with a number.\n0 means passed. anything else means failed.',150,{size:60,maxW:1450});
const t=frame(60,300,1380,300,'terminal','stays');
text('$ pytest -q',110,t+60,40,'start');text('(output)',150,t+108,38,'start',GREY);text('$ echo $?',110,t+158,40,'start');text('0',110,t+208,40,'start');
text('a copy of the repo with two mistakes in it',W/2,680,40,'middle',GREY);
highlight(975,725,240,510);
rect(60,720,1380,520,{strokeWidth:3});line(60,820,1440,820,{strokeWidth:2.6});
text('command',90,788,40,'start',GREY);text('checks',680,788,40,'start',GREY);text('exit code',1095,788,40,'middle',GREY);
[['ruff check .','python style','1'],['pytest -q','python results','0'],['sqlfluff lint warehouse/models','SQL style','0'],['dbt build','the data','1']].forEach(([c,k,n],i)=>{
  const y=890+i*105;text(c,90,y,40,'start');text(k,680,y,40,'start');text(n,1095,y+4,52);
  (n==='0'?okMark:noMark)(1320,y-12,34);if(i<3)line(60,y+40,1440,y+40,{strokeWidth:1.6,stroke:GREY});});
const gy=1880,s=0.6,head=gy-790*s;
person(680,gy,{s,pose:'point',to:[1000,1265],mood:'neutral',look:1});
cBubble('ruff and dbt say no. the change waits.',300,1470,{to:[640,head],size:48,maxW:380});
cLabel('an',680+70*s,gy-260*s);
signature();
