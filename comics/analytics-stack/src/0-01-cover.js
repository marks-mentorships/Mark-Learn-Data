// size: 1500x2000
// out: comics/analytics-stack/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about the analytics stack: messy data on top, one tidy path from sources to a chart at the bottom.
// top: the mess (same sources as the deck cover)
cyl(110,250,190,210); text('app db',205,385,46);
rect(420,280,300,160); text('CRM',570,380,60); line(470,410,670,408,{strokeWidth:2});
const tx=840,ty=240,cw=[230,200],rh=72;
rect(tx,ty,430,rh*4,{strokeWidth:2.8}); line(tx+cw[0],ty,tx+cw[0],ty+rh*4,{strokeWidth:2.4});
[1,2,3].forEach(i=>line(tx,ty+rh*i,tx+430,ty+rh*i,{strokeWidth:i===1?2.6:1.8}));
[['city','amount'],['Hanoi','12.5'],['Hanoi','12.5'],['Hanio','8,5']].forEach((r,i)=>{
  text(r[0],tx+cw[0]/2,ty+rh*i+50,40,'middle',i?INK:GREY);text(r[1],tx+cw[0]+cw[1]/2,ty+rh*i+50,40,'middle',i?INK:GREY);});
arrow([[1370,600],[1330,560],[1285,500]],{strokeWidth:2.4,stroke:GREY}); text('typo',1380,650,44,'middle',GREY);

// title
highlight(590,870,330,105);
text('the analytics stack,',750,820,112); text('drawn',750,950,112);
text('a comic in four chapters',750,1070,56,'middle',GREY);

// bottom: the tidy path, with an pointing at the answer
['db','crm','csv'].forEach((n,i)=>{const y=1300+i*140;rect(90,y,200,90);text(n,190,y+60,46);
  arrow([[290,y+45],[370,y+45+(1440-y-45)*0.3],[455,1440+(i-1)*40]],{strokeWidth:2.6});});
cyl(465,1300,250,290); text('warehouse',590,1470,44);
arrow([[730,1440],[770,1415],[815,1440]],{stroke:BLUE,strokeWidth:3.2});
frame(830,1290,340,300,'browser');
[[870,90],[940,150],[1010,120],[1080,200]].forEach(([x,h])=>rect(x,1560-h,50,h,{fill:INK,fillStyle:'hachure',hachureGap:14,strokeWidth:2.4}));
person(1310,1720,{s:0.5,pose:'point',look:-1,mood:'happy',to:[1150,1420]});
text('an',1310,1800,50);
signature();
