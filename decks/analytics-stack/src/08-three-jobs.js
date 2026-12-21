// size: 2000x1125
// out: decks/analytics-stack/images/08-three-jobs.png
// Reader gets: an analytics stack does three jobs in order: collect raw data, process it into clean tables, present it as charts.
const table=(x,y,cw,rh,rows,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);rect(x,y,w,rh*rows.length,{strokeWidth:2.8});
  for(let r=1;r<rows.length;r++)line(x,y+r*rh,x+w,y+r*rh,{strokeWidth:r===1?3.2:2});
  let cx=x;cw.forEach((c,i)=>{if(i)line(cx,y,cx,y+rh*rows.length,{strokeWidth:2});cx+=c;});
  rows.forEach((row,r)=>{let px=x;row.forEach((v,i)=>{text(v,px+cw[i]/2,y+r*rh+rh*0.7,size,'middle',r===0?GREY:INK);px+=cw[i];});});};
text('every stack does three jobs',1000,115,80);
const X=[90,740,1390],BW=520,BY=345,BH=470;
highlight(X[1]-30,BY-100,BW+60,BH+130);           // process
const names=['collect','process','present'], subs=['one central place','clean + model','answer questions'];
names.forEach((n,i)=>{text(n,X[i]+BW/2,BY-30,70);rect(X[i],BY,BW,BH);text(subs[i],X[i]+BW/2,BY+BH+70,42,'middle',GREY);});
[0,1].forEach(i=>arrow([[X[i]+BW+15,BY+BH/2],[X[i]+BW+65,BY+BH/2-25],[X[i]+BW+120,BY+BH/2]],{strokeWidth:3.2}));
const ch=['chapter 2','chapter 3','chapter 4'];
ch.forEach((c,i)=>text(c,X[i]+BW/2,BY+BH+150,42));
// 1 three sources land in one table; the dupe and the typo come from different sources
const sx=[X[0]+100,X[0]+260,X[0]+420];
cyl(sx[0]-50,BY+22,100,104);text('db',sx[0],BY+95,34);
rect(sx[1]-55,BY+32,110,80);text('crm',sx[1],BY+86,34);
rect(sx[2]-55,BY+32,110,80);line(sx[2]-55,BY+52,sx[2]+55,BY+52,{strokeWidth:1.6,stroke:GREY});
text('sheet',sx[2],BY+94,32);
arrow([[sx[0],BY+132],[sx[0]+25,BY+150],[sx[0]+55,BY+172]],{strokeWidth:2.4});
arrow([[sx[1],BY+120],[sx[1]+4,BY+146],[sx[1],BY+172]],{strokeWidth:2.4});
arrow([[sx[2],BY+120],[sx[2]-25,BY+150],[sx[2]-55,BY+172]],{strokeWidth:2.4});
table(X[0]+45,BY+182,[140,150,140],55,[['city','amount','source'],['Hanoi','12.5','db'],['Hanoi','12.5','crm'],['Hanio','8,5','sheet'],['Saigon','7','db']],32);
// 2 clean table
table(X[1]+45,BY+50,[250,180],70,[['city','amount'],['Hanoi','12.5'],['Hanoi','8.5'],['Saigon','7']]);
text('dupe removed',X[1]+BW/2,BY+390,40,'middle',GREY);text('typo fixed',X[1]+BW/2,BY+440,40,'middle',GREY);
// 3 bar chart in a browser
frame(X[2]+30,BY+45,BW-60,BH-90,'browser');
const by=BY+BH-100;line(X[2]+80,by,X[2]+BW-80,by,{strokeWidth:2.4});
rect(X[2]+130,by-190,100,190,{fill:'#999',fillStyle:'hachure',hachureGap:8,strokeWidth:2.6});
rect(X[2]+290,by-63,100,63,{fill:'#999',fillStyle:'hachure',hachureGap:8,strokeWidth:2.6});
text('21',X[2]+180,by-205,42);text('7',X[2]+340,by-78,42);
text('Hanoi',X[2]+180,by+45,38);text('Saigon',X[2]+340,by+45,38);
signature();
