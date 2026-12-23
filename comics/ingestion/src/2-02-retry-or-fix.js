// size: 1500x2000
// out: comics/ingestion/images/2-02-retry-or-fix.png
// kit: tools/comic-kit.js
// Reader gets: retry failures that can go away by themselves, and fix the ones that are your own mistake.
cCaption('the API is busy today. some requests fail. is a second try worth it?',160);
const tray=(x,y,w,h,t)=>{line(x,y,x+20,y+h);line(x+20,y+h,x+w-20,y+h);line(x+w-20,y+h,x+w,y);text(t,x+w/2,y-20,56);};
tray(70,450,660,460,'try again'); tray(770,450,660,460,'stop and fix');
highlight(128,488,104,62);
text('429',180,535,46); text('too many requests',270,535,42,'start');
text('500 502 503 504',115,630,42,'start'); text('server trouble',270,690,42,'start',GREY);
text('timeout',115,790,44,'start'); text('lost connection',115,880,44,'start');
[['400','wrong parameter'],['401','wrong key'],['404','wrong address']].forEach(([c,d],i)=>{
  text(c,880,570+i*120,46); text(d,970,570+i*120,42,'start');});
rect(170,945,1160,90,{strokeWidth:2.4}); text('return status in {429, 500, 502, 503, 504}',W/2,1005,42);
const gy=1890,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'neutral',look:1});
person(1150,gy,{s,pose:'think',mood:'unsure',look:-1});
cLabel('tuan',285,gy-190,{side:'left'}); cLabel('an',1195,gy-190);
cBubble('429 starts with a 4, but i should try again?',1070,1175,{to:[1150,head],size:44,maxW:540});
cBubble('yes. it only means: slow down.',380,1260,{to:[335,head],size:44,maxW:420});
signature();
