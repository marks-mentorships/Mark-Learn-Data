// size: 1500x2000
// out: comics/airflow/images/3-07-branch-or-stop.png
// kit: tools/comic-kit.js
// Reader gets: A branch chooses one path and skips the other, and a short circuit goes on or skips everything after it.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('sometimes the right thing to do depends on the data',150,{size:60});
text('choose a path',70,330,50,'start');
c3box(200,360,360,80,'check_quality');
arrow([[380,445],[386,470],[380,495]]);
c3box(260,500,240,80,'route');
arrow([[310,585],[240,620],[200,665]]);arrow([[450,585],[520,620],[560,665]]);
rect(80,670,240,90,{strokeWidth:2.8,stroke:GREY,strokeLineDash:[16,12]});text('load',200,728,40,'middle',GREY);
text('skipped',200,805,38,'middle',GREY);
c3box(440,670,240,90,'alert');c3tick(720,715);
lines(['found 3 rows','with city Hanio'],520,525,38,46,'start',GREY);
highlight(905,588,340,54);
c3code(['@task.branch','def route(bad_rows):','    if bad_rows > 0:','        return "alert"','    return "load"'],820,420,630);
line(60,900,1440,900,{strokeWidth:1.8,stroke:GREY});
text('go on or stop',70,970,50,'start');
c3box(140,1000,360,80,'has_new_rows');text('returns False',520,1052,38,'start');
[['transform',1125],['load',1250]].forEach(([n,y])=>{arrow([[320,y-42],[325,y-22],[320,y-4]]);
  rect(180,y,280,80,{strokeWidth:2.8,stroke:GREY,strokeLineDash:[16,12]});text(n,320,y+53,40,'middle',GREY);text('skipped',490,y+53,38,'start',GREY);});
rect(775,1010,700,190,{strokeWidth:2.4});lines(['@task.short_circuit','def has_new_rows():','    return count_new_rows() > 0'],797,1070,38,50);
text('skipped is not failed',1120,1270,40,'middle',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(1240,gy,{s,mood:'neutral',look:-1});
cBubble('a branch returns the name of the next task.',660,1465,{to:[1215,head],size:46,maxW:600});
cLabel('an',1240+70*s,gy-380*s);
signature();
