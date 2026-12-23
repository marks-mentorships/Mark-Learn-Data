// size: 1500x2000
// out: comics/streaming/images/4-02-two-clocks.png
// kit: tools/comic-kit.js
// Reader gets: event time is when something happened, and processing time is when your program saw it, and they can be far apart.
cCaption('every event has two times. most of the time they are close. not always.',140,{size:62});
text('evt-0014  booking_created  1020',W/2,390,44);
const X=m=>160+(m-10)*58, ax=680;
line(110,ax,1400,ax,{strokeWidth:3});
[10,15,20,25,30].forEach(m=>{line(X(m),ax-16,X(m),ax+16);text('09:'+m,X(m),ax+62,40);});
text('utc',1400,ax-22,40,'end',GREY);
const a=X(10+20/60), b=X(26+49/60);
[a,b].forEach(x=>ell(x,ax,28,28,{fill:INK,fillStyle:'solid'}));
for(let i=0;i<20;i++){const q=t=>[a+(b-a)*t,ax-30-170*Math.sin(Math.PI*t)];
  if(i<19)line(...q(i/20),...q((i+0.6)/20),{stroke:BLUE,strokeWidth:4,roughness:0.6});else arrow([q(0.95),q(0.975),q(0.995)],{stroke:BLUE,strokeWidth:4,roughness:0.4});}
rect((a+b)/2-30,ax-250,60,96,{fill:'#fff',fillStyle:'solid'});line((a+b)/2-10,ax-238,(a+b)/2+10,ax-238,{strokeWidth:2});text('no signal',(a+b)/2,ax-100,40);
highlight(90,772,500,60);
text('event_time: it happened',105,817,44,'start');text('09:10:20',105,870,40,'start',GREY);
text('received_at: it arrived',1400,817,44,'end');text('09:26:49',1400,870,40,'end',GREY);
text('when the 373 events arrived',100,945,40,'start',GREY);
[['within 3 seconds: 320',320],['30 seconds to 4 minutes: 39',39],['10 to 23 minutes: 14',14]].forEach(([s,n],i)=>{
  const y=990+i*68;text(s,100,y+32,40,'start');rect(720,y,n*2,40,{fill:INK,fillStyle:'hachure',strokeWidth:2.6,roughness:0.8});});
text('received_at is the time the server wrote down.',100,1225,38,'start',GREY);
text('here it stands for processing time',100,1270,38,'start',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});person(1360,gy,{s,mood:'unsure',look:-1});
text('an',140,1960,44);cLabel('linh',1325,1700,{side:'left'});
cBubble('which one is the real time?',960,1400,{to:[1310,head+90],size:44,maxW:420});
cBubble('the one the guest lived through. the other is ours.',510,1680,{to:[190,head+100],size:44,maxW:520});
signature();
