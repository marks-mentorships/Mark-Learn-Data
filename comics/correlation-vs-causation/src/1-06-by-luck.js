// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-06-by-luck.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: look at enough columns, and some will match by luck. Of 100 columns of dice, 7 reach an r of 0.4 or more with the money of 24 homes, up or down. Tickets had 0.39 (multiple comparisons).
cCaption('can two columns match by pure luck?\ntuan, our engineer, rolls 100 columns of dice.',150,{size:62,maxW:1600});
const die=(cx,cy,n,w=84)=>{rect(cx-w/2,cy-w/2,w,w,{strokeWidth:3,roughness:1});const q=w*0.25;
  ({1:[[0,0]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]]})[n].forEach(([a,b])=>ccDot(cx+a*q,cy+b*q,13));};
text('home',120,360,42,'start',GREY);text('dice',360,360,42,'middle',GREY);text('money, million VND',870,360,42,'end',GREY);
line(110,385,880,385,{strokeWidth:2.6});
[[1,4,'48.6'],[2,4,'70.1'],[3,1,'38.8'],[4,3,'55.8']].forEach(([h,d,m],i)=>{const y=445+i*98;text(String(h),170,y+18,50);die(360,y,d,80);text(m,870,y+18,50,'end');});
text('... 24 homes, one roll for each',110,835,44,'start',GREY);
const gy=1440,s=0.5;person(1240,gy,{s,look:-1,mood:'happy'});cLabel('tuan',1275,gy-90);
// r of each dice column with the money: Python random.Random(0), see BRIEF.md
const rs=[-0.123,-0.062,0.059,0.253,0.013,0.294,0.068,0.161,-0.031,-0.109,-0.039,-0.217,-0.018,-0.102,-0.216,-0.126,-0.223,0.017,0.389,0.273,0.158,-0.001,-0.111,0.178,-0.114,-0.073,0.134,0.161,-0.325,-0.315,-0.318,-0.395,0.317,0.188,0.001,-0.049,0.254,0.408,-0.081,-0.069,0.428,0.172,-0.105,0.224,0.384,0.041,-0.387,-0.319,-0.526,-0.016,-0.083,0.14,-0.142,0.262,0.443,-0.117,-0.056,0.4,-0.033,-0.081,-0.282,-0.221,0.167,0.044,0.015,0.356,-0.01,0.07,-0.354,-0.372,0.025,0.087,-0.169,-0.052,0.242,0.176,-0.135,-0.158,-0.091,0.031,0.454,0.001,-0.228,-0.347,-0.044,0.258,0.312,0.408,0.078,-0.039,0.378,0.08,0.296,-0.07,0.065,0.047,-0.123,0.088,0.009,0.029];
const R=ccRuler(100,1400,1450),n={};
rs.forEach(r=>{const b=Math.floor(r*20+1e-9);n[b]=(n[b]||0)+1;ccDot(R((b+0.5)/20),1450-34*n[b]+8,28,Math.abs(r)>=0.4);});
text('one dot is the r',110,1000,46,'start');text('of one dice column',110,1060,46,'start');text('and the money',110,1120,46,'start');
arrow([[R(0.39),1640],[R(0.39)+3,1570],[R(0.39),1480]],{stroke:BLUE,strokeWidth:5});
text('tickets had 0.39',R(0.39),1695,50);
highlight(95,1722,1080,82);
text('7 of 100 (black) reach 0.4 or -0.4 by luck alone',110,1782,46,'start');
text('24 homes are few. with more homes, luck gets weaker.',110,1870,42,'start',GREY);
cBubble('and a die\nknows nothing\nabout homes.',1190,720,{to:[1240,gy-790*s-4],size:48,maxW:560});
signature();
