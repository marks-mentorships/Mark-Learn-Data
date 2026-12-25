// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-02-copy-it-all.png
// kit: tools/comic-kit.js
// Reader gets: a full load copies every row again. The copy is right, deletes included, but it cannot say what happened during the day.
const tick=(x,y)=>{curve([[x-30,y+2],[x-16,y+20],[x-8,y+26]],{strokeWidth:5});curve([[x-8,y+26],[x+10,y-6],[x+36,y-30]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
// a printed photo: white border, wider at the bottom. Returns the picture area.
const photo=(x,y,w,h,m=w*0.05)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});rect(x+m,y+m,w-2*m,h-m*3.6,{strokeWidth:2.4});return {x:x+m,y:y+m,w:w-2*m,h:h-m*3.6};};
// the four changes of the day: did they reach the copy?
const score=(y,v)=>{text('did it reach the copy?',75,y-32,42,'start',GREY);rect(60,y,1380,190,{strokeWidth:3});
  ['45 is new','44 checked_in','44 checked_out','43 deleted'].forEach((l,i)=>{const x=60+345*i;if(i)line(x,y,x,y+190,{strokeWidth:1.6,stroke:GREY});
    text(l,x+172,y+62,38);(v[i]?tick:cross)(x+172,y+128);});};
cCaption('a full load takes a new photo of the whole table.',140,{size:64,maxW:1000});
const p=photo(560,320,860,1010,45);
text('id',p.x+40,p.y+62,44,'start',GREY);text('state',p.x+170,p.y+62,44,'start',GREY);line(p.x,p.y+85,p.x+p.w,p.y+85,{strokeWidth:2.4});
for(let i=0;i<42;i++)line(p.x+30,p.y+115+i*9.6,p.x+p.w-30,p.y+115+i*9.6,{strokeWidth:2,stroke:GREY,roughness:0.8});
text('42 rows, the same as last night',p.x+385,p.y+568,42,'middle',GREY);
[['44','checked_out'],['45','pending']].forEach(([a,b],i)=>{text(a,p.x+40,p.y+675+i*78,54,'start');text(b,p.x+170,p.y+675+i*78,54,'start');});
highlight(840,1225,300,78);text('44 rows',990,1285,62);
// tuan and a camera on three legs
const gy=1330,s=0.72;
person(170,gy,{s,mood:'neutral',look:1});
rect(330,905,130,95,{strokeWidth:3.4});rect(362,882,45,22,{strokeWidth:2.6});ell(480,952,42,66,{strokeWidth:3.2});
[[325,1335],[395,1340],[470,1335]].forEach(([x,y])=>line(395,1002,x,y,{strokeWidth:3.2}));
cBubble('right again.\nbut 42 rows\nare the same.',285,520,{to:[172,gy-790*s-8],size:46,maxW:360});
text('tuan',170,1395,46);
score(1530,[1,0,1,1]);
text('one photo a night: it never saw booking 44 checked_in.',W/2,1800,42);
signature();
