// size: 1500x2000
// out: comics/airflow/images/3-08-trigger-rules.png
// kit: tools/comic-kit.js
// Reader gets: By default a task needs all tasks before it to succeed, and `all_done` lets a cleanup run whatever happened.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('one task failed, so the cleanup never ran. the temp files are piling up.',150,{size:60});
[60,800].forEach((x,k)=>{
  text(k?'all_done':'all_success (the default)',x+320,330,44);
  c3box(x,370,310,100,'load_payments',{fs:38});c3box(x+330,370,310,100,'load_bookings',{fs:38});
  c3cross(x+155,515);c3tick(x+485,515);
  arrow([[x+200,515],[x+240,540],[x+270,580]]);arrow([[x+440,515],[x+400,540],[x+370,580]]);
  if(k){c3box(x+180,590,280,90,'cleanup');c3tick(x+505,635);}
  else{rect(x+180,590,280,90,{fill:GREY,fillStyle:'hachure',hachureGap:16,stroke:GREY,fillWeight:1});
    rect(x+230,610,180,50,{stroke:'none',fill:'#fff',fillStyle:'solid'});text('cleanup',x+320,648,40);
    text('upstream_failed',x+320,725,38,'middle',GREY);}});
line(750,300,750,720,{strokeWidth:1.8,stroke:GREY});
rect(280,745,940,245,{strokeWidth:2.4});
lines(['all_success: every one succeeded','all_done: every one finished','one_failed: at least one failed','none_failed: none failed, skips are fine'],320,800,40,55);
highlight(566,1018,420,56);
c3code(['@task(trigger_rule="all_done")','def cleanup(): ...'],400,1005,700);

const gy=1900,s=0.5,head=gy-790*s;
person(280,gy,{s,mood:'unsure',look:1});
person(1220,gy,{s,mood:'neutral',look:-1});
cBubble('my disk is full of temp files.',390,1290,{to:[290,head],size:44,maxW:460});
cBubble('cleanup should run, pass or fail.',1100,1290,{to:[1210,head],size:44,maxW:460});
cLabel('tuan',280-70*s,gy-380*s,{side:'left'});
cLabel('an',1220+70*s,gy-380*s);
signature();
