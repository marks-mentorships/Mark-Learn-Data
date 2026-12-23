// size: 1500x2000
// out: comics/streaming/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about loading a topic into a table without losing or doubling rows, even after a crash.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
const p3bolt=(x,y,k=1,c=INK)=>{const p=[[20,0],[-25,70],[5,70],[-20,140],[45,52],[12,52],[45,0],[20,0]].map(([a,b])=>[x+a*k,y+b*k]);p.slice(1).forEach((q,i)=>line(...p[i],...q,{stroke:c,strokeWidth:3.6,roughness:0.8}));};
cChapter('chapter 3','nothing lost, nothing twice','an loads the events into a table');
// short log
for(let i=0;i<4;i++){p3box(90+i*90,1220,90,90);text(String(i),135+i*90,1360,40);}
arrow([[470,1265],[520,1255],[575,1265]]);
// laptop
p3box(600,1150,300,200,{strokeWidth:3.2});rect(625,1175,250,150,{strokeWidth:2});
line(600,1350,560,1400);line(900,1350,940,1400);line(560,1400,940,1400);
p3bolt(745,930,1.35,BLUE);
arrow([[925,1265],[975,1255],[1030,1265]]);
cyl(1060,1130,330,290);
text('bookings.duckdb',1225,1490,46);
signature();
