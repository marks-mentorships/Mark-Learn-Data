// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-08-play-it-back.png
// kit: tools/comic-kit.js
// Reader gets: start with one full copy, apply the events in order, and the copy is right, deletes included. Keep the events and you keep the history from that day on.
const tick=(x,y)=>{curve([[x-30,y+2],[x-16,y+20],[x-8,y+26]],{strokeWidth:5});curve([[x-8,y+26],[x+10,y-6],[x+36,y-30]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
// a printed photo: white border, wider at the bottom. Returns the picture area.
const photo=(x,y,w,h,m=w*0.05)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});rect(x+m,y+m,w-2*m,h-m*3.6,{strokeWidth:2.4});return {x:x+m,y:y+m,w:w-2*m,h:h-m*3.6};};
// the four changes of the day: did they reach the copy?
const score=(y,v)=>{text('did it reach the copy?',75,y-32,42,'start',GREY);rect(60,y,1380,190,{strokeWidth:3});
  ['45 is new','44 checked_in','44 checked_out','43 deleted'].forEach((l,i)=>{const x=60+345*i;if(i)line(x,y,x,y+190,{strokeWidth:1.6,stroke:GREY});
    text(l,x+172,y+62,38);(v[i]?tick:cross)(x+172,y+128);});};
cCaption('start with one photo. then play the diary back.',140,{size:64,maxW:1000});
// one copy per step: the slots of 43, 44 and 45 never move
const X=i=>32+i*291,w=272,yT=475,sh=140;
highlight(X(4)+8,yT+8,w-16,sh-16);
const slot=(i,k,id,st,now)=>{const x=X(i),y=yT+k*sh,c=now||!i?INK:GREY;
  if(!id){rect(x+12,y+12,w-24,sh-24,{strokeWidth:2,stroke:GREY,strokeLineDash:[10,9]});text(st,x+w/2,y+86,46);return;}
  text(id,x+21,y+58,48,'start',c);text(st,x+21,y+110,38,'start',c);if(now)rect(x+5,y+7,w-10,sh-14,{strokeWidth:4.6});};
photo(X(0)-2,yT-16,w+4,3*sh+76,8);
[['insert 45',1],['update 44',2],['update 44',3],['delete 43',4]].forEach(([t,i])=>{const c=X(i)+w/2;rect(X(i),yT,w,3*sh,{strokeWidth:3});
  ell(c,340,68,68,{strokeWidth:3});text(String(i),c,355,44);text(t,c,425,46);arrow([[c-(i>1?245:140),340],[c-100,337],[c-46,340]],{strokeWidth:2.8});});
text('one photo',X(0)+w/2,425,46);
[0,1,2,3].forEach(i=>slot(i,0,'43','checked_out'));slot(4,0,'','gone');
slot(0,1,'44','confirmed');slot(1,1,'44','confirmed');slot(2,1,'44','checked_in',1);slot(3,1,'44','checked_out',1);slot(4,1,'44','checked_out');
slot(0,2,'','');slot(1,2,'45','pending',1);[2,3,4].forEach(i=>slot(i,2,'45','pending'));
score(1060,[1,1,1,1]);
const gy=1850,s=0.58,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});person(1320,gy,{s,mood:'happy',look:-1});
cBubble('and my 3,000,000?',600,1360,{to:[225,head+60],size:48,maxW:480});
cBubble('gone from the report. keep the events, and you keep the history from now on.',745,1675,{to:[1265,head+100],size:46,maxW:560});
cLabel('linh',220,gy-60);cLabel('an',1270,gy-60,{side:'left'});
signature();
