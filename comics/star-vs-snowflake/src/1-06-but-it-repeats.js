// size: 1500x2000
// out: comics/star-vs-snowflake/images/1-06-but-it-repeats.png
// kit: tools/comic-kit.js
// Reader gets: the star repeats "Hanoi, North, Vietnam" on every Hanoi home. But a column store keeps each word once per block of rows (dictionary encoding), so splitting the table saves little.
// a house, a city and a country: a box with a roof, a skyline or a flag on top. (x,y,w,h) is the box, t the height of the top
const svPoly=(pts,o={})=>add(rc.polygon(pts,O(Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:1.1},o))));
const svHouse=(x,y,w,h,t=w*0.3)=>{const e=Math.min(34,w*0.07);svPoly([[x-e,y],[x+w/2,y-t],[x+w+e,y]]);rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svCity=(x,y,w,h,t=w*0.35)=>{const p=[[0,0],[0,.45],[.18,.45],[.18,1],[.36,1],[.36,.6],[.5,.6],[.5,.85],[.68,.85],[.68,.35],[.84,.35],[.84,.7],[1,.7],[1,0]];
  svPoly(p.map(([a,b])=>[x+a*w,y-b*t]),{roughness:0.7});[[.27,.75],[.27,.45],[.59,.62],[.59,.32],[.92,.42]].forEach(([a,b])=>line(x+a*w,y-b*t,x+a*w,y-b*t+t*0.12,{strokeWidth:4,roughness:0.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
const svFlag=(x,y,w,h,t=w*0.35)=>{const px=x+w*0.34,fw=t*0.95,fh=t*0.55;line(px,y,px,y-t,{strokeWidth:4});
  curve([[px,y-t],[px+fw*0.35,y-t-10],[px+fw*0.7,y-t+8],[px+fw,y-t]]);curve([[px,y-t+fh],[px+fw*0.35,y-t+fh-10],[px+fw*0.7,y-t+fh+8],[px+fw,y-t+fh]]);line(px+fw,y-t,px+fw,y-t+fh);
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});};
cCaption('the star writes the same words again and again. is that a waste of space?',130,{size:62,maxW:1300});
const homes=['Hanoi','Hanoi','Da Lat','Hanoi','Hoi An','Hanoi'],codes=[1,1,2,1,3,1],y0=440,rh=76;
text('what you see',300,350,48);text('what a column store keeps',1010,350,48);
rect(80,380,480,rh*7,{strokeWidth:3});line(80,y0+16,560,y0+16,{strokeWidth:2.4});
text('listing_id',290,436,40,'end',GREY);text('city_name',330,436,40,'start',GREY);
homes.forEach((h,i)=>{text(String(i+1),290,y0+68+i*rh,50,'end');text(h,330,y0+68+i*rh,50,'start');});
arrow([[585,650],[640,640],[700,645]],{strokeWidth:5});
rect(720,380,150,rh*7,{strokeWidth:3});codes.forEach((c,i)=>{text(String(c),795,y0+68+i*rh,54);});line(720,y0+16,870,y0+16,{strokeWidth:2.4});text('city',795,436,40,'middle',GREY);
highlight(1000,470,380,230);rect(990,460,400,250,{strokeWidth:3});
[['1','Hanoi'],['2','Da Lat'],['3','Hoi An']].forEach(([a,b],i)=>{text(a,1030,530+i*72,54,'start');text(b,1110,530+i*72,54,'start');});
text('each word once',1190,770,50);text('per block of rows',1190,830,46);text('column store: a warehouse that saves each column on its own',80,972,40,'start',GREY);
// measured: 48 px per MB
rect(80,1105,48*22,80,{strokeWidth:3.2,fill:'#ddd',fillStyle:'hachure'});text('22 MB',1160,1164,58,'start');
rect(80,1300,48*1.6,80,{strokeWidth:3.2,fill:'#111',fillStyle:'hachure'});text('1.6 MB',175,1360,58,'start');
text('city, region and country as plain text',80,1080,46,'start');text('the same words in the column store',80,1275,46,'start');
const gy=1900,s=0.56,head=gy-790*s;
person(1290,gy-30,{s,mood:'unsure',look:-1});cLabel('tuan',1240,gy-150,{side:'left'});
cBubble('the column store already did my trick. my split saves less than a tenth of the table.',570,1640,{to:[1235,head+60],size:48,maxW:760});
text('measured on one laptop, 1 million made-up homes',1440,1356,40,'end',GREY);
signature();
