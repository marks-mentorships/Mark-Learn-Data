// size: 1500x2000
// out: comics/correlation-vs-causation/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: two numbers that move together may hang on the same strings. Before you act, find out who pulls them.
text('correlation',750,240,150);text('vs causation',750,400,150);
highlight(445,480,610,84);text('who pulls the strings?',750,542,58);
// the curtain: a rail, folds, a wavy hem
line(170,650,1330,650,{strokeWidth:7});
const hem=[];for(let i=0;i<=16;i++)hem.push([210+i*67.5,900+(i%2?26:0)]);
line(210,650,210,900,{strokeWidth:3.4});line(1290,650,1290,900,{strokeWidth:3.4});curve(hem,{strokeWidth:3.4});
for(let i=1;i<16;i++)if(i<6||i>10)line(210+i*67.5,672,210+i*67.5+(i%2?6:-6),890,{strokeWidth:1.6,roughness:0.8,stroke:GREY});
text('?',750,850,190);
[[400,'tickets'],[1100,'money']].forEach(([x,n],i)=>{ccString([[x,926],[x+2,1000],[x,1100]]);
  ccTag('',x,1100,380,330);
  curve(i?[[x-140,1330],[x-60,1275],[x+20,1240],[x+130,1140]]:[[x-140,1335],[x-50,1290],[x+40,1215],[x+130,1150]],{strokeWidth:5});
  text(n,x,1392,60);});
person(750,1850,{s:0.66,mood:'unsure',look:-1,pose:'think'});
signature();
