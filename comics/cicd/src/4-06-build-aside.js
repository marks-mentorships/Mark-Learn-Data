// size: 1500x2000
// out: comics/cicd/images/4-06-build-aside.png
// kit: tools/comic-kit.js
// Reader gets: build the new version next to the live one, and go live by moving one link.
const tick=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.5,y,x-r*0.12,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x-r*0.12,y+r*0.42,x+r*0.52,y-r*0.42,{strokeWidth:3.6,roughness:0.8});};
const cross=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.42,y-r*0.42,x+r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x+r*0.42,y-r*0.42,x-r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});};
const dashed={strokeLineDash:[14,12],disableMultiStroke:true};
const sign=(x,y)=>{line(x,y,x,y+170,{strokeWidth:4});line(x-45,y+170,x+45,y+170,{strokeWidth:3});rect(x-110,y-42,220,78,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('current',x,y+12,46);};
cCaption('deploy means: put the new version\nwhere people read it.\nnever build on top of the live one.',140,{size:60});
rect(60,370,1380,830,{strokeWidth:2.6});text('site/',100,430,50,'start');
text('releases/',1030,430,46);
rect(640,460,780,720,{strokeWidth:2.2});
cyl(690,485,150,190,dashed);text('releases/.new',880,565,46,'start');text('built and tested here first',880,625,38,'start',GREY);
cyl(690,720,150,190);text('releases/1.3.0',880,810,46,'start');tick(1280,795,34);
rect(670,950,480,180,dashed);text('releases/1.4.0',910,1055,46,'middle',GREY);
highlight(180,773,210,60);
sign(285,800);
arrow([[400,800],[520,795],[670,810]],{strokeWidth:3.6});
arrow([[400,830],[500,940],[660,1030]],{...dashed,stroke:BLUE,strokeWidth:3.6});
text('next',450,985,38,'middle',GREY);
text('site/current/stays.duckdb',80,1150,40,'start');
curve([[590,1137],[960,1205],[1150,1310],[1265,1450]],{...dashed,strokeWidth:2.6});
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,pose:'point',to:[330,1510],mood:'happy',look:1});
person(1310,gy,{s,mood:'happy',look:-1});
rect(1345,1650,80,100,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});[1675,1700,1725].forEach(y=>line(1359,y,1411,y,{strokeWidth:2}));
cBubble('you always open current. i only move the sign.',560,1360,{to:[250,head+55],size:44,maxW:500});
cBubble('i did not even notice. i like that.',830,1680,{to:[1250,head+50],size:44,maxW:450});
cLabel('an',220,1760);cLabel('linh',1280,1760,{side:'left'});
signature();
