// size: 1500x2000
// out: comics/ingestion/images/2-04-ten-pages-fifteen-requests.png
// kit: tools/comic-kit.js
// Reader gets: with retries, a run with five failed requests still brings home all ten pages.
cCaption('an runs it against a server\nthat keeps failing.',150);
const pg=[1,2,3,4,4,5,6,6,6,7,8,9,9,10,10];
const code=[200,200,200,503,200,200,429,503,200,200,200,503,200,429,200];
const wait={4:1,7:1,8:2,12:1,14:1};
highlight(760,1345,580,74);
pg.forEach((p,i)=>{const n=i+1,x=80+(i%5)*280,y=300+Math.floor(i/5)*295;
  rect(x,y,220,170,{strokeWidth:2.8});
  text('#'+n,x+14,y+44,38,'start',GREY); text('page '+p,x+110,y+100,44); text(String(code[i]),x+110,y+152,44);
  if(wait[n]){line(x+170,y+18,x+200,y+48,{strokeWidth:4});line(x+200,y+18,x+170,y+48,{strokeWidth:4});
    text('wait '+wait[n]+' s',x+110,y+232,40);}});
ell(80+2*280+110,300+295+80,270,200,{stroke:BLUE,strokeWidth:3.6});
for(let i=9;i>=0;i--)rect(960+i*7,1150+i*7,120,130,{fill:'#fff',fillStyle:'solid',strokeWidth:2.2});
text('10 pages, 500 bookings',1050,1398,48);
rect(540,1570,890,170,{fill:'#eee',fillStyle:'solid',stroke:GREY,strokeWidth:2});
text('the requests library can also do this:',985,1640,40);
text('Retry + HTTPAdapter + session.mount',985,1705,40);
const gy=1890,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
cLabel('an',215,gy-170);
cBubble('five failures, and nothing is missing.',340,1280,{to:[180,head],size:44,maxW:420});
signature();
