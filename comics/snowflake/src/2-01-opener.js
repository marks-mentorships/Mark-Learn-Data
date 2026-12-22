// size: 1500x2000
// out: comics/snowflake/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about querying messy data, undoing mistakes and keeping tables fresh.
cChapter('chapter 2','data that keeps changing','the files are loaded. now the data starts to move.');
// table whose last two rows slide off the edge
rect(130,1060,520,180,{strokeWidth:3}); line(130,1150,650,1150,{strokeWidth:2.4});
line(300,1060,300,1240,{strokeWidth:1.8,stroke:GREY});
[1105,1195].forEach(y=>{line(160,y,270,y,{strokeWidth:2.4});line(340,y,600,y,{strokeWidth:2.4});});
const slid=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a),p=(u,v)=>[x+u*c-v*s,y+u*s+v*c];
  [[0,0,520,0],[520,0,520,90],[520,90,0,90],[0,90,0,0],[170,0,170,90]].forEach(([a1,b1,a2,b2])=>line(...p(a1,b1),...p(a2,b2),{strokeWidth:2.8}));
  line(...p(30,45),...p(140,45),{strokeWidth:2.4});line(...p(210,45),...p(470,45),{strokeWidth:2.4});};
slid(200,1330,0.2); slid(250,1520,0.4);
const paper=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a),p=(u,v)=>[x+u*c-v*s,y+u*s+v*c];
  const q=[p(-60,-75),p(60,-75),p(60,75),p(-60,75)];q.forEach((v,i)=>line(...v,...q[(i+1)%4],{strokeWidth:2.8}));
  text('{ }',x,y+18,60);line(x+75,y-95,x+115,y-140,{strokeWidth:2,stroke:GREY});line(x+40,y-105,x+65,y-135,{strokeWidth:2,stroke:GREY});};
paper(1270,1010,0.3); paper(1020,1120,-0.25); paper(1300,1270,-0.15); paper(760,1270,0.2);
const gy=1850,s=0.65;
person(1000,gy,{s,pose:'point',to:[1050,1230],mood:'happy',look:1});
cLabel('an',1045,gy-190);
signature();
