// size: 1500x2000
// out: comics/kimball-vs-inmon/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: Inmon and Kimball are two plans for one data warehouse: the middle first, or star by star.
text('Kimball vs Inmon',W/2,270,130);
text('two plans for one warehouse',W/2,390,56,'middle',GREY);
const bx=(x,y,w,h,o={})=>rect(x-w/2,y-h/2,w,h,{strokeWidth:3,fill:'#fff',fillStyle:'solid',...o});
const dn=(x1,y1,x2,y2)=>arrow([[x1,y1],[(x1+x2)/2+4,(y1+y2)/2],[x2,y2]],{strokeWidth:3.2});
const src=x=>{bx(x,590,150,100);line(x-75,572,x+75,572,{strokeWidth:2.2});};
// a small star: arms first, then boxes
const star=(x,y)=>{[[-65,-95],[65,-95]].forEach(([a,b])=>{line(x,y,x+a,y+b,{strokeWidth:2.8});bx(x+a,y+b,80,54,{strokeWidth:2.6});});line(x,y,x,1130,{strokeWidth:3});bx(x,y,130,80);};
// left: Kimball, three stars on shared tables
[150,390,630].forEach(x=>{src(x);star(x,945);dn(x,650,x,896);});
highlight(82,1138,616,84);
rect(70,1130,640,100,{strokeWidth:3.4});text('shared tables',390,1197,50);
// right: Inmon, one middle, then marts
[870,1110,1350].forEach((x,i)=>{src(x);dn(x,650,[1010,1110,1210][i],760);});
cyl(930,770,360,340);text('one middle',1110,980,54);
[870,1110,1350].forEach((x,i)=>{dn([1010,1110,1210][i],1125,x,1215);bx(x,1290,170,130);line(x-85,1265,x+85,1265,{strokeWidth:2.2});line(x-85,1310,x+85,1310,{strokeWidth:1.6,stroke:GREY});});
line(750,540,750,1360,{strokeWidth:2,stroke:GREY,roughness:0.5});
text('Kimball',390,1420,64);text('Inmon',1110,1420,64);
const gy=1880,s=0.52;
person(390,gy,{s,mood:'happy',look:1});person(750,gy,{s,pose:'think',mood:'unsure'});person(1110,gy,{s,mood:'happy',look:-1});
cLabel('an',390-75*s,gy-300*s,{side:'left'});cLabel('linh',750+80*s,gy-300*s);cLabel('tuan',1110+75*s,gy-300*s);
signature();
