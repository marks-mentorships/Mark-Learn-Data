// size: 1500x2000
// out: comics/dbt/images/5-01-next-morning.png
// kit: tools/comic-kit.js
// Reader gets: the build now runs at night in the right order, tests included, so everyone starts the day with the right number.
cCaption('the next morning, nobody runs a script',130,{size:62,maxW:1300});
frame(200,210,1100,270,'terminal','prod, 2:00');
highlight(240,400,500,56);
lines(['$ dbt build --target prod','Completed successfully'],250,360,44,82);
const node=(n,x,y,wd,ok=true)=>{rect(x,y,wd,80,{strokeWidth:2.6,stroke:ok?INK:GREY});text(n,x+wd/2,y+53,38,'middle',ok?INK:GREY);
  if(ok){line(x+wd-24,y-6,x+wd-10,y+10,{strokeWidth:4});line(x+wd-10,y+10,x+wd+22,y-30,{strokeWidth:4});}};
const to=(a,b)=>arrow([a,[(a[0]+b[0])/2,(a[1]+b[1])/2],b],{strokeWidth:2.4,roughness:0.8});
const ya=560,yb=720,yc=880;
['raw_users','raw_bookings','raw_payments'].forEach((n,i)=>node(n,25,[ya,yb,yc][i],295,false));
node('stg__users',360,ya,300);node('stg__bookings',360,yb,300);node('stg__payments',360,yc,300);
node('int_booking_payments',720,yc,400);
node('dim_users',1150,ya,290);node('fct_bookings',1150,yb,290);
[ya,yb,yc].forEach(y=>to([322,y+40],[356,y+40]));
to([662,ya+40],[1146,ya+40]);to([662,ya+70],[1146,yb+20]);to([662,yb+40],[1146,yb+40]);
to([662,yc+40],[716,yc+40]);to([1000,yc-4],[1200,yb+86]);
// the four old scripts, retired
[0,1,2,3].forEach(i=>rect(640+i*14,985+i*12,170,80,{stroke:GREY,strokeWidth:2}));
text('retired',880,1060,44,'start',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(200,gy,{s,pose:'wave',mood:'happy',look:1});
person(680,gy,{s,pose:'rest',mood:'happy'});
person(1160,gy,{s,pose:'rest',mood:'happy',look:-1});
// an's cup
const hx=1160+44*s,hy=gy-318*s;
rect(hx-4,hy-28,48,54,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});curve([[hx+44,hy-18],[hx+66,hy-6],[hx+44,hy+12]],{strokeWidth:2.4});
curve([[hx+10,hy-42],[hx+18,hy-58],[hx+10,hy-74]],{strokeWidth:2});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('the number is new, and it\u2019s right.',420,1240,{to:[210,head],size:46,maxW:440});
cBubble('and i was asleep when it ran.',1040,1240,{to:[1155,head],size:46,maxW:440});
text('linh',200,gy+65,48);text('tuan',680,gy+65,48);text('an',1160,gy+65,48);
signature();
