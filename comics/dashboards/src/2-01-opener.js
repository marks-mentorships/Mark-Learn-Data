// size: 1500x2000
// out: comics/dashboards/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about finding which part of a number moved, and drawing it honestly.
cChapter('chapter 2','why did it move?','february lost 23.4%, and linh wants to know where');
// y from zero: 1,400,000 is 700px above the base
const base=1750,py=v=>base-v*700/1400000;
const P=[[300,'january',1333160,'1,333,160'],[750,'february',1020600,'1,020,600'],[1200,'march',1200000,'1,200,000']].map(([x,m,v,l])=>[x,py(v),m,l]);
line(150,base,1350,base,{strokeWidth:2.6,roughness:0.6});
P.slice(1).forEach((p,i)=>line(P[i][0],P[i][1],p[0],p[1],{strokeWidth:4,roughness:0.5}));
P.forEach(([x,y,m,l],i)=>{ell(x,y,24,24,{fill:INK,fillStyle:'solid',strokeWidth:1});text(m,x,base+60,46);text(l,x,i===1?y+115:y-40,46);});
ell(P[1][0],P[1][1],90,80,{stroke:BLUE,strokeWidth:4});
text('?',750,P[1][1]-90,190);
signature();
