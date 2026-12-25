// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-02-correlation.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: a correlation says that two numbers move together, causation that one of them moves the other. r says how closely, from -1 to 1, and it never says why.
cCaption('an draws one dot for each home.\ndo tickets and money move together?',150,{size:64,maxW:1400});
const X=t=>220+t*88,Y=m=>1080-m*4.6;
line(X(0),1080,X(9)+50,1080,{strokeWidth:3.4});line(X(0),1080,X(0),Y(150),{strokeWidth:3.4});
for(let t=0;t<=9;t++)text(String(t),X(t),1140,42);
[50,100,150].forEach(m=>{line(X(0)-12,Y(m),X(0)+12,Y(m),{strokeWidth:2.6});text(String(m),X(0)-26,Y(m)+14,42,'end');});
text('money, in million VND',110,345,42,'start',GREY);text('tickets',X(9)+20,1200,42,'end',GREY);
// tickets and money of the 24 homes, in the order of the id
[[1,48.6],[2,70.1],[3,38.8],[1,55.8],[1,28.9],[0,11],[5,45.2],[8,52.8],[3,4.05],[3,85.2],[2,34.4],[1,11.25],[2,55],[4,140.5],[2,24.7],[3,75.95],[5,20.25],[2,49],[8,49.9],[9,71.55],[3,15.4],[2,5.4],[0,0],[0,0]]
  .forEach(([t,m],i)=>ccDot(X(t)+(i===22?-11:i===23?13:0),Y(m),25));
const gy=1190,s=0.62,head=gy-790*s;
person(1290,gy,{s,look:-1,mood:'happy'});
cBubble('a bit, yes.\nbut that does\nnot say why.',1222,460,{to:[1290,head-6],size:46,maxW:330});
cLabel('an',1245,1105,{side:'left'});
const R=ccRuler(200,1300,1625);
[[-1,(i)=>[i*26-65,i*20-50]],[0,(i)=>[[-60,-20],[-30,35],[0,-45],[25,15],[60,-25],[45,50]][i]],[1,(i)=>[i*26-65,50-i*20]]].forEach(([v,f])=>{
  rect(R(v)-90,1400,180,150,{strokeWidth:2.4,stroke:GREY});for(let i=0;i<6;i++){const [a,b]=f(i);ccDot(R(v)+a,1475+b,16);}});
text('one up, one down',R(-1)-90,1375,42,'start',GREY);text('no link',R(0),1375,42,'middle',GREY);text('both up, one line',R(1)+90,1375,42,'end',GREY);
arrow([[R(0.39),1755],[R(0.39)+3,1710],[R(0.39),1655]],{stroke:BLUE,strokeWidth:5});
highlight(R(0.39)-155,1768,310,88);text('r = 0.39',R(0.39),1832,68);
text('tickets and money',R(0.39)-175,1797,46,'end');text('of our 24 homes',R(0.39)-175,1857,46,'end');
text('correlation (r): how closely two numbers move together',110,1282,44,'start');
text('causation: one number moves the other',110,1940,44,'start');
signature();
