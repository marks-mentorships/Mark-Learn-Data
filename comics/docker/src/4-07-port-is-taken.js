// size: 1500x2000
// out: comics/docker/images/4-07-port-is-taken.png
// kit: tools/comic-kit.js
// Reader gets: only one container at a time can use a port on your computer, so change your side, the number on the left of the last colon.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('two web pages want the same door',130,{size:66,maxW:1300});
rect(60,200,1380,580,{strokeWidth:3});text("an\u2019s computer",90,260,44,'start');
const door4=(x,y,w,h,n)=>{rect(x,y,w,h);ell(x+w-22,y+h*0.58,14,14,{fill:INK,fillStyle:'solid'});text(n,x+w/2-8,y+h*0.38,42);};
door4(170,390,150,240,'18088');
ell(245,505,260,330,{stroke:BLUE,strokeWidth:4});
box4(880,290,500,180);text('homestay-web',1180,395,44);door4(880,310,90,140,'80');
box4(880,570,500,180);text('homestay-docs',1180,675,44);door4(880,590,90,140,'80');
arrow([[870,370],[620,370],[370,460]]);text('got it',620,345,40);
arrow([[870,670],[650,660],[480,590]],{strokeWidth:2.6});cross4(440,575,24);text('did not',660,730,40);
frame(60,810,1380,590,'terminal');
text('$ docker run -d --name homestay-docs \\',100,935,38,'start');
text('-p 127.0.0.1:18088:80 nginx:1.30.9-alpine',140,983,38,'start');
text('... Bind for 127.0.0.1:18088 failed:',100,1035,38,'start');text('port is already allocated',100,1083,38,'start');
line(100,1125,1400,1125,{strokeWidth:1.8});text('the fix',100,1185,44,'start');
text('$ docker rm homestay-docs',100,1250,38,'start');text('the failed box still holds its name',1415,1250,38,'end',GREY);
text('$ docker run -d --name homestay-docs \\',100,1310,38,'start');
highlight(311,1325,112,48);
text('-p 127.0.0.1:18089:80 nginx:1.30.9-alpine',140,1360,38,'start');
const gy=1890,s=0.48,head=gy-790*s;
person(130,gy,{s,mood:'unsure',look:1});person(1360,gy,{s,mood:'happy',look:-1});
cBubble('both boxes use port 80. is that the problem?',660,1545,{to:[195,head+20],size:44,maxW:530});
cBubble('no. each box has its own 80. my 18088 is taken.',720,1800,{to:[1300,head+60],size:44,maxW:650});
text('hoa',130,1950,44);text('an',1255,1810,44,'end');line(1265,1795,1320,1795,{strokeWidth:2.6});
signature();
